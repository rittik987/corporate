// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create roles
  console.log('Creating roles...');
  const clientRole = await prisma.role.upsert({
    where: { name: 'CLIENT' },
    update: {},
    create: {
      name: 'CLIENT',
      description: 'Client user',
      permissions: ['view_services', 'create_requests'],
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Administrator',
      permissions: ['all'],
    },
  });

  console.log('✅ Roles created');

  // Create categories
  console.log('Creating service categories...');
  const categories = [
    {
      name: 'Business Formation',
      slug: 'business-formation',
      description: 'Register and incorporate your business legally',
      icon: '🏢',
      color: '#3B82F6',
    },
    {
      name: 'GST & Taxation',
      slug: 'gst-taxation',
      description: 'GST registration, filing, and tax returns',
      icon: '💰',
      color: '#F59E0B',
    },
    {
      name: 'Intellectual Property',
      slug: 'intellectual-property',
      description: 'Protect your trademarks, copyrights, and patents',
      icon: '⚖️',
      color: '#EC4899',
    },
  ];

  for (const cat of categories) {
    await prisma.publicServiceCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  console.log('✅ Categories created');

  // Get categories
  const businessFormationCat = await prisma.publicServiceCategory.findUnique({
    where: { slug: 'business-formation' },
  });

  const gstTaxationCat = await prisma.publicServiceCategory.findUnique({
    where: { slug: 'gst-taxation' },
  });

  // Create services with full dynamic fields
  console.log('Creating services with dynamic fields...');
  const services = [
    {
      name: 'Private Limited Company Registration',
      slug: 'private-limited-company-registration',
      popular: true,
      shortDescription: 'Register your Private Limited Company with complete legal compliance',
      fullDescription: 'A Private Limited Company is one of the most popular business structures in India. It offers limited liability protection and is ideal for startups and growing businesses. Our expert team will handle the entire registration process seamlessly.',
      icon: '🏢',
      govtFee: 500,
      serviceFee: 1999,
      totalPrice: 2499,
      deliveryTime: '10-15 business days',
      clientsServed: 1200,
      successRate: 99.8,
      categoryId: businessFormationCat!.id,
      features: JSON.stringify([
        'Name Approval (RUN)',
        'Digital Signature Certificate (DSC)',
        'Director Identification Number (DIN)',
        'Certificate of Incorporation',
        'PAN & TAN',
        'MOA & AOA Drafting',
      ]),
      documentsRequired: JSON.stringify([
        'PAN Card of all Directors',
        'Aadhaar Card of all Directors',
        'Address Proof (Utility Bill/Rental Agreement)',
        'Passport Size Photographs',
        'Digital Signature of Directors',
      ]),
      processSteps: JSON.stringify([
        { step: 1, title: 'Name Application', description: 'Apply for company name approval with MCA' },
        { step: 2, title: 'DSC & DIN', description: 'Obtain Digital Signature Certificate and Director Identification Number' },
        { step: 3, title: 'Filing', description: 'File incorporation forms with Registrar of Companies' },
        { step: 4, title: 'Incorporation', description: 'Receive Certificate of Incorporation and commence business' },
      ]),
      applicationForm: JSON.stringify([
        {
          id: 'companyName1',
          label: 'Proposed Company Name 1',
          type: 'text',
          placeholder: 'e.g., Apex Solutions Private Limited',
          required: true,
        },
        {
          id: 'companyName2',
          label: 'Proposed Company Name 2 (Optional)',
          type: 'text',
          placeholder: 'e.g., Nova Tech Private Limited',
          required: false,
        },
        {
          id: 'businessActivity',
          label: 'Brief Business Activity',
          type: 'textarea',
          placeholder: 'Describe what your company will do',
          required: true,
        },
        {
          id: 'directors',
          label: 'Director Details',
          type: 'dynamic-group',
          groupLabel: 'Director',
          min: 2,
          max: 15,
          addLabel: 'Add Another Director',
          required: true,
          fields: [
            { id: 'name', label: 'Full Name (as per PAN)', type: 'text', placeholder: 'Enter full name', required: true },
            { id: 'email', label: 'Email', type: 'email', placeholder: 'director@example.com', required: true },
            { id: 'phone', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
          ],
        },
        {
          id: 'registeredOfficeAddress',
          label: 'Registered Office Address',
          type: 'textarea',
          placeholder: 'Full address including PIN code',
          required: true,
        },
      ]),
      requiredDocuments: JSON.stringify([
        {
          id: 'directorPan',
          label: 'PAN Card for {name} (Director {index})',
          description: 'Clear PDF or JPG copy for each director. Max 5MB.',
          required: true,
          dynamic: { source: 'directors', nameKey: 'name' },
        },
        {
          id: 'directorAadhaar',
          label: 'Aadhaar Card for {name} (Director {index})',
          description: 'Front and back for each director. Clear PDF or JPG copy. Max 5MB.',
          required: true,
          dynamic: { source: 'directors', nameKey: 'name' },
        },
        {
          id: 'officeAddressProof',
          label: 'Registered Office Address Proof',
          description: 'Latest Utility Bill (Electricity/Water) or Rental Agreement.',
          required: true,
        },
        {
          id: 'nocFromOwner',
          label: 'No Objection Certificate (NOC)',
          description: 'NOC from the property owner if the office is rented.',
          required: false,
        },
      ]),
      faqs: JSON.stringify([
        {
          question: 'What is a Private Limited Company?',
          answer: 'A Private Limited Company is a business structure that offers limited liability protection to its shareholders. It can have 2-200 members and is ideal for startups and growing businesses.',
        },
        {
          question: 'How many directors are required?',
          answer: 'A minimum of 2 directors and maximum of 15 directors are required. All directors must be Indian residents with valid DIN and DSC.',
        },
      ]),
      whatsIncluded: JSON.stringify([
        '2 Director Identification Numbers (DINs)',
        '2 Digital Signature Certificates (DSCs)',
        'Company Name Reservation (RUN)',
        'MOA & AOA Preparation',
        'Certificate of Incorporation',
        'PAN & TAN of Company',
        'Lifetime Expert Support',
      ]),
    },
    {
      name: 'GST Registration',
      slug: 'gst-registration',
      popular: true,
      shortDescription: 'Get your business registered under GST',
      fullDescription: 'GST registration is mandatory for businesses with turnover above ₹20 lakhs (₹10 lakhs for NE states). Get your GSTIN and start collecting input tax credit legally.',
      icon: '💰',
      govtFee: 0,
      serviceFee: 999,
      totalPrice: 999,
      deliveryTime: '3-5 business days',
      clientsServed: 2500,
      successRate: 99.9,
      categoryId: gstTaxationCat!.id,
      features: JSON.stringify([
        'GSTIN',
        'GST Certificate',
        'Input Tax Credit',
        'Legal Recognition',
        'Interstate Business',
      ]),
      documentsRequired: JSON.stringify([
        'PAN Card',
        'Aadhaar Card',
        'Business Proof',
        'Bank Account Details',
        'Photographs',
      ]),
      processSteps: JSON.stringify([
        { step: 1, title: 'Application', description: 'Submit GST application with documents' },
        { step: 2, title: 'Verification', description: 'GST officer verifies details' },
        { step: 3, title: 'ARN Generation', description: 'Get Application Reference Number' },
        { step: 4, title: 'GSTIN', description: 'Receive GST Identification Number' },
      ]),
      applicationForm: JSON.stringify([
        { id: 'businessName', label: 'Business Name', type: 'text', placeholder: 'Your Business Name', required: true },
        { id: 'pan', label: 'PAN Number', type: 'text', placeholder: 'ABCDE1234F', required: true },
        { id: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
        { id: 'email', label: 'Email Address', type: 'email', placeholder: 'business@example.com', required: true },
        { id: 'businessAddress', label: 'Business Address', type: 'textarea', placeholder: 'Complete business address', required: true },
      ]),
      requiredDocuments: JSON.stringify([
        { id: 'panCard', label: 'PAN Card', description: 'PAN card of the business/proprietor', required: true },
        { id: 'aadhaar', label: 'Aadhaar Card', description: 'Aadhaar card of the proprietor', required: true },
        { id: 'addressProof', label: 'Address Proof', description: 'Utility bill or rental agreement', required: true },
        { id: 'bankStatement', label: 'Bank Statement', description: 'Latest 3 months bank statement', required: true },
      ]),
      faqs: JSON.stringify([
        {
          question: 'Who needs GST registration?',
          answer: 'Businesses with turnover above ₹20 lakhs (₹10 lakhs for special category states) must register for GST. E-commerce sellers and inter-state suppliers must register regardless of turnover.',
        },
        {
          question: 'What is GSTIN?',
          answer: 'GSTIN (GST Identification Number) is a unique 15-digit number assigned to every GST registered business. It is state-wise and PAN-based.',
        },
      ]),
      whatsIncluded: JSON.stringify([
        'GSTIN (GST Identification Number)',
        'GST Registration Certificate',
        'Input Tax Credit Eligibility',
        'GST Compliance Guide',
        'Free Consultation Call',
      ]),
    },
  ];

  for (const service of services) {
    await prisma.publicService.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  console.log('✅ Services created');

  // Create test client user
  console.log('Creating test client user...');
  const bcrypt = await import('bcryptjs');
  const hashedPassword = await bcrypt.hash('Test@123', 10);

  await prisma.user.upsert({
    where: { email: 'testclient@example.com' },
    update: {},
    create: {
      id: 'CLI' + Date.now(),
      email: 'testclient@example.com',
      passwordHash: hashedPassword,
      name: 'Test Client',
      phone: '9876543210',
      roleId: clientRole.id,
      emailVerified: new Date(),
      mustChangePassword: false,
    },
  });

  console.log('✅ Test client created');
  console.log('');
  console.log('🎉 Seed completed successfully!');
  console.log('');
  console.log('Test Credentials:');
  console.log('  Email: testclient@example.com');
  console.log('  Password: Test@123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
