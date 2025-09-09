const puppeteer = require("puppeteer");

const url = "http://localhost:3000"; // seu site rodando localmente
const output = "pagina.pdf";

const generatePDF = async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.pdf({
    path: output,
    format: "A4",
    printBackground: true,
  });
  await browser.close();
  console.log(`✅ PDF gerado: ${output}`);
};

generatePDF();
