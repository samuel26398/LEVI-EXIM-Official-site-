const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const productSelect=document.getElementById("formProduct");
const riceWrap=document.getElementById("riceVarietyWrap");
function updateRice(){riceWrap.classList.toggle("hidden",productSelect.value!=="Rice");}
productSelect.addEventListener("change",updateRice);
document.querySelectorAll("[data-product]").forEach(button=>button.addEventListener("click",()=>{productSelect.value=button.dataset.product;updateRice();document.getElementById("enquiry").scrollIntoView({behavior:"smooth"});}));
document.getElementById("buyerForm").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const lines=[
    "LEVI EXIM – International Export Enquiry","",
    "Buyer name: "+data.get("name"),
    "Company: "+data.get("company"),
    "Business email: "+data.get("email"),
    "Phone / WhatsApp: "+data.get("phone"),
    "Country: "+data.get("country"),
    "Destination port: "+(data.get("port")||"Not specified"),
    "Product: "+data.get("product"),
    "Rice variety: "+(data.get("product")==="Rice"?data.get("riceVariety"):"Not applicable"),
    "Quantity: "+data.get("quantity"),
    "Packaging: "+data.get("packaging"),
    "Preferred Incoterm: "+data.get("incoterm"),
    "Target shipment date: "+(data.get("shipmentDate")||"Not specified"),
    "Specifications: "+(data.get("specifications")||"Not specified")
  ];
  const subject=encodeURIComponent("Export Enquiry – "+data.get("product")+" – "+data.get("country"));
  const body=encodeURIComponent(lines.join("\n"));
  document.getElementById("formStatus").textContent="Your email application should open with the enquiry prepared. Please review and send it to LEVI EXIM.";
  window.location.href="mailto:Queries@leviexim.com?subject="+subject+"&body="+body;
});