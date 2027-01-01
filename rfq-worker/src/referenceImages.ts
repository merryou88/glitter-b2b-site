const maxImageBytes = 5 * 1024 * 1024;
const maxRequestBytes = 3 * maxImageBytes + 128 * 1024;

export interface ReferenceImage {
  filename: string;
  content: ArrayBuffer;
  type: string;
  disposition: "attachment";
}

export class UploadError extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

// Also bound requests sent without Content-Length, before parsing multipart data.
async function boundedForm(request: Request) {
  const tooLarge = new UploadError("Choose up to 3 images, 5 MB each.", 413);
  if (Number(request.headers.get("content-length")) > maxRequestBytes) throw tooLarge;
  if (!request.body) throw new UploadError("Missing image upload.");
  const reader = request.body.getReader();
  let size = 0;
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const chunk = await reader.read();
      if (chunk.done) return controller.close();
      size += chunk.value.byteLength;
      if (size > maxRequestBytes) {
        controller.error(tooLarge);
        await reader.cancel();
        return;
      }
      controller.enqueue(chunk.value);
    },
    cancel(reason) { return reader.cancel(reason); },
  });
  return new Response(body, { headers: { "Content-Type": request.headers.get("content-type")! } }).formData();
}

function imageType(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  if (bytes.length < 24) return null;
  if (view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a &&
      view.getUint32(8) === 13 && view.getUint32(12) === 0x49484452 &&
      view.getUint32(bytes.length - 8) === 0x49454e44) return "image/png";
  if (view.getUint16(0) === 0xffd8 && bytes[2] === 0xff &&
      view.getUint16(bytes.length - 2) === 0xffd9) return "image/jpeg";
  if (view.getUint32(0) === 0x52494646 && view.getUint32(4, true) === bytes.length - 8 &&
      view.getUint32(8) === 0x57454250 &&
      [0x56503820, 0x5650384c, 0x56503858].includes(view.getUint32(12))) return "image/webp";
  return null;
}

export async function readProjectUpload(request: Request) {
  const form = await boundedForm(request);
  const fields = form.getAll("payload");
  const files = form.getAll("images");
  if (fields.length !== 1 || typeof fields[0] !== "string" || fields[0].length > 65536 ||
      [...form.keys()].some(key => key !== "payload" && key !== "images")) {
    throw new UploadError("Invalid project details.");
  }
  const payload = JSON.parse(fields[0]);
  if (payload?.inquiryType !== "custom-development" || files.length < 1 || files.length > 3) {
    throw new UploadError("Include 1–3 reference images for a custom project.");
  }
  const attachments: ReferenceImage[] = [];
  for (const file of files) {
    if (typeof file === "string" || !file.size || file.size > maxImageBytes) {
      throw new UploadError("Each reference image must be non-empty and at most 5 MB.", 413);
    }
    const content = await file.arrayBuffer();
    const type = imageType(new Uint8Array(content));
    if (!type || type !== file.type) throw new UploadError("Use valid JPG, PNG or WebP images.");
    const extension = type === "image/jpeg" ? "jpg" : type.slice(6);
    attachments.push({ filename: `reference-${attachments.length + 1}.${extension}`, type, content, disposition: "attachment" });
  }
  return { payload, attachments };
}
