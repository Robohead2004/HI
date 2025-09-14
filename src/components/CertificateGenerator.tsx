import React from 'react';
import jsPDF from 'jspdf';
import { Award, Download } from 'lucide-react';

interface CertificateGeneratorProps {
  userName: string;
  completionDate: string;
  duration: number;
  onGenerate?: () => void;
}

const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({
  userName,
  completionDate,
  duration,
  onGenerate
}) => {
  const generateCertificate = () => {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Set background color
    pdf.setFillColor(248, 250, 252);
    pdf.rect(0, 0, 297, 210, 'F');

    // Add border
    pdf.setDrawColor(59, 130, 246);
    pdf.setLineWidth(2);
    pdf.rect(10, 10, 277, 190);

    // Add inner border
    pdf.setDrawColor(147, 197, 253);
    pdf.setLineWidth(1);
    pdf.rect(15, 15, 267, 180);

    // Title
    pdf.setFontSize(32);
    pdf.setTextColor(30, 64, 175);
    pdf.setFont('helvetica', 'bold');
    pdf.text('CERTIFICATE OF COMPLETION', 148.5, 50, { align: 'center' });

    // Subtitle
    pdf.setFontSize(16);
    pdf.setTextColor(75, 85, 99);
    pdf.setFont('helvetica', 'normal');
    pdf.text('This is to certify that', 148.5, 70, { align: 'center' });

    // Name
    pdf.setFontSize(28);
    pdf.setTextColor(17, 24, 39);
    pdf.setFont('helvetica', 'bold');
    pdf.text(userName, 148.5, 90, { align: 'center' });

    // Achievement text
    pdf.setFontSize(16);
    pdf.setTextColor(75, 85, 99);
    pdf.setFont('helvetica', 'normal');
    pdf.text('has successfully completed the', 148.5, 110, { align: 'center' });

    // Program name
    pdf.setFontSize(20);
    pdf.setTextColor(30, 64, 175);
    pdf.setFont('helvetica', 'bold');
    pdf.text('PROFESSIONAL INTERNSHIP PROGRAM', 148.5, 125, { align: 'center' });

    // Duration
    pdf.setFontSize(14);
    pdf.setTextColor(75, 85, 99);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Duration: ${duration} months`, 148.5, 140, { align: 'center' });

    // Completion date
    pdf.text(`Completed on: ${completionDate}`, 148.5, 155, { align: 'center' });

    // Signature line
    pdf.setDrawColor(156, 163, 175);
    pdf.setLineWidth(0.5);
    pdf.line(200, 175, 270, 175);
    pdf.setFontSize(12);
    pdf.text('Program Director', 235, 185, { align: 'center' });

    // Add logo/seal placeholder
    pdf.setDrawColor(59, 130, 246);
    pdf.setFillColor(59, 130, 246);
    pdf.circle(50, 160, 15, 'FD');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.text('SEAL', 50, 163, { align: 'center' });

    // Save the PDF
    pdf.save(`${userName.replace(/\s+/g, '_')}_Internship_Certificate.pdf`);
    
    if (onGenerate) {
      onGenerate();
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4">
          <Award className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          🎉 Congratulations!
        </h3>
        <p className="text-gray-600 mb-6">
          You've successfully completed your internship program. 
          Download your official certificate below.
        </p>
        <button
          onClick={generateCertificate}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Download className="w-5 h-5 mr-2" />
          Download Certificate
        </button>
      </div>
    </div>
  );
};

export default CertificateGenerator;