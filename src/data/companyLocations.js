export const legalName = "Guangzhou Jiahong Fabric Co., Ltd.";
export const brand = { "@type": "Brand", "@id": "https://nixiafabric.com/#brand", name: "Nixia Fabric" };

function place(id, name, streetAddress, addressLocality, addressRegion) {
  return {
    "@type": "Place", "@id": "https://nixiafabric.com/factory/#" + id, name,
    address: { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, addressCountry: "CN" },
  };
}
export const factory = place("visit", "Guangzhou factory",
  "No. 63 Chuangqi Road, Shilou Town, Panyu District", "Guangzhou", "Guangdong");
export const showroom = place("showroom", "Yiwu showroom",
  "Gate 133, Unit 2, Street 2, Yiwu Global Digital Trade Center, No. 888 Chunfeng Avenue, Futian Subdistrict", "Yiwu", "Zhejiang");

function formatAddress({ address: a }) {
  return [a.streetAddress, a.addressLocality, a.addressRegion, "China"].join(", ");
}
export const factoryAddress = formatAddress(factory);
export const showroomAddress = formatAddress(showroom);
