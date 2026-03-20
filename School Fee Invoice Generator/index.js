 // Initialize jsPDF
  const { jsPDF } = window.jspdf;

  function numberToWords(num) {
    const ones = ['', 'One','Two','Three','Four','Five','Six','Seven','Eight','Nine'];
    const tens = ['', '', 'Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
    const teens = ['Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];

    function toWords(n) {
      if (n < 10) return ones[n];
      if (n < 20) return teens[n - 10];
      if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
      if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' and ' + toWords(n % 100) : '');
      return '';
    }

    if (num === 0) return 'Zero';
    let result = '';
    if (num >= 100000) result += toWords(Math.floor(num / 100000)) + ' Lakh ', num %= 100000;
    if (num >= 1000) result += toWords(Math.floor(num / 1000)) + ' Thousand ', num %= 1000;
    if (num > 0) result += toWords(num);
    return result.trim() + ' Rupees Only';
  }

  function calculateTotal() {
    const total = ['tuitionFee', 'examFee', 'activityFee', 'otherCharges']
      .map(id => parseFloat(document.getElementById(id).value) || 0)
      .reduce((a, b) => a + b, 0);
    document.getElementById('totalAmount').textContent = total.toFixed(2);
    document.getElementById('amountInWords').textContent = numberToWords(Math.floor(total));
    return total;
  }

  function updateSchoolInfo() {
    document.getElementById('schoolNameDisplay').textContent = document.getElementById('schoolName').value || '[SCHOOL NAME]';
    document.getElementById('schoolAddressDisplay').textContent = document.getElementById('schoolAddress').value || '[School Address, Phone]';
  }

  function previewLogo() {
    const file = document.getElementById('logoInput').files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        const logo = document.getElementById('logoPreview');
        logo.src = e.target.result;
        logo.classList.remove('d-none');
      };
      reader.readAsDataURL(file);
    }
  }

  function createStaticInvoice() {
    const invoiceBox = document.getElementById('invoiceBox');
    const staticInvoice = invoiceBox.cloneNode(true);
    
    // Remove interactive elements
    const noPrintElements = staticInvoice.querySelectorAll('.no-print');
    noPrintElements.forEach(el => el.remove());
    
    // Convert inputs to text
    const inputs = staticInvoice.querySelectorAll('input, select');
    inputs.forEach(input => {
      const span = document.createElement('span');
      if (input.type === 'date' && input.value) {
        const date = new Date(input.value);
        span.textContent = date.toLocaleDateString();
      } else if (input.type === 'number') {
        span.textContent = input.value || '';
      } else if (input.tagName === 'SELECT') {
        span.textContent = input.options[input.selectedIndex]?.text || ' ';
      } else {
        span.textContent = input.value || '';
      }
      span.style.display = 'inline-block';
      span.style.minWidth = '100px';
      input.replaceWith(span);
    });
    
    return staticInvoice;
  }

  function createDuplicateInvoice() {
    const duplicateContainer = document.createElement('div');
    duplicateContainer.className = 'duplicate-invoice';
    
    // Create left copy
    const leftCopy = document.createElement('div');
    leftCopy.className = 'invoice-copy';
    leftCopy.appendChild(createStaticInvoice());
    
    // Create right copy
    const rightCopy = document.createElement('div');
    rightCopy.className = 'invoice-copy';
    rightCopy.appendChild(createStaticInvoice());
    
    // Add "Copy" label to each
    const leftLabel = document.createElement('div');
    leftLabel.className = 'text-center mb-2 fw-bold';
    leftLabel.textContent = 'SCHOOL COPY';
    leftCopy.insertBefore(leftLabel, leftCopy.firstChild);
    
    const rightLabel = document.createElement('div');
    rightLabel.className = 'text-center mb-2 fw-bold';
    rightLabel.textContent = 'PARENT COPY';
    rightCopy.insertBefore(rightLabel, rightCopy.firstChild);
    
    duplicateContainer.appendChild(leftCopy);
    duplicateContainer.appendChild(rightCopy);
    
    return duplicateContainer;
  }

  function updatePreview() {
    calculateTotal();
    updateSchoolInfo();
    
    const preview = document.getElementById('invoicePreview');
    preview.innerHTML = '';
    const duplicateInvoice = createDuplicateInvoice();
    preview.appendChild(duplicateInvoice);
    
    // Also update the print version with the exact same content
    const printVersion = document.getElementById('invoicePrint');
    printVersion.innerHTML = '';
    printVersion.appendChild(duplicateInvoice.cloneNode(true));
  }

  async function downloadPDF() {
    updatePreview();
    
    // Show loading state
    const pdfBtn = document.querySelector('.btn-success');
    const originalText = pdfBtn.innerHTML;
    pdfBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Generating PDF...';
    pdfBtn.disabled = true;
    
    try {
      // Use the preview content directly for PDF generation
      const previewContent = document.getElementById('invoicePreview').cloneNode(true);
      
      // Create a temporary div with the exact preview content
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '210mm';
      tempDiv.style.padding = '2mm';
      tempDiv.style.background = 'white';
      tempDiv.style.zIndex = '9999';
      tempDiv.appendChild(previewContent);
      document.body.appendChild(tempDiv);
      
      // Wait for rendering
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        scrollX: 0,
        scrollY: 0,
        windowWidth: tempDiv.scrollWidth,
        windowHeight: tempDiv.scrollHeight,
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width+10;
      
      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save('School-Fee-Invoice.pdf');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      // Clean up
      const tempDiv = document.querySelector('div[style*="z-index: 9999"]');
      if (tempDiv) document.body.removeChild(tempDiv);
      
      // Restore button state
      pdfBtn.innerHTML = originalText;
      pdfBtn.disabled = false;
    }
  }

  // Initialize with current date
  document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('issueDate').value = today;
    const due = new Date(); due.setDate(due.getDate() + 7);
    document.getElementById('dueDate').value = due.toISOString().split('T')[0];
    updatePreview();
  });