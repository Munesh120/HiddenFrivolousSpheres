const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateCertificate = (studentName, courseName, date) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ layout: 'landscape' });
    const filename = `cert_${Date.now()}.pdf`;
    const dir = path.join(__dirname, '../certificates');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    const filepath = path.join(dir, filename);
    const stream = fs.createWriteStream(filepath);
    doc.pipe(stream);
    doc.fontSize(30).text('CERTIFICATE OF COMPLETION', { align: 'center' });
    doc.moveDown();
    doc.fontSize(20).text('This is to certify that', { align: 'center' });
    doc.fontSize(26).text(studentName, { align: 'center' });
    doc.fontSize(20).text(`has successfully completed the course`, { align: 'center' });
    doc.fontSize(24).text(courseName, { align: 'center' });
    doc.fontSize(16).text(`Date: ${date}`, { align: 'center' });
    doc.end();
    stream.on('finish', () => resolve(`/certificates/${filename}`));
    stream.on('error', reject);
  });
};

module.exports = generateCertificate;