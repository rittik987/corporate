// // data/services.ts

// import {
//   Service,
//   CategoryInfo,
//   ComboPlan,
//   ServiceCategory,
// } from '@/types/services';

// export const categories: CategoryInfo[] = [
//   {
//     id: 'business-formation',
//     name: 'Business Formation',
//     description: 'Register and incorporate your business legally',
//     icon: '🏢',
//     color: '#3B82F6',
//   },
//   {
//     id: 'business-contracts',
//     name: 'Business Contracts & Agreements',
//     description: 'Legal agreements and contracts for your business',
//     icon: '📄',
//     color: '#8B5CF6',
//   },
//   {
//     id: 'business-licenses',
//     name: 'Business Licenses',
//     description: 'Get all required licenses for your business',
//     icon: '📋',
//     color: '#10B981',
//   },
//   {
//     id: 'gst-taxation',
//     name: 'GST & Taxation',
//     description: 'GST registration, filing, and tax returns',
//     icon: '💰',
//     color: '#F59E0B',
//   },
//   {
//     id: 'intellectual-property',
//     name: 'Intellectual Property',
//     description: 'Protect your trademarks, copyrights, and patents',
//     icon: '⚖️',
//     color: '#EC4899',
//   },
//   {
//     id: 'legal-notices',
//     name: 'Legal Notices',
//     description: 'Legal notices and compliance documentation',
//     icon: '⚠️',
//     color: '#EF4444',
//   },
//   {
//     id: 'company-changes',
//     name: 'Company Changes',
//     description: 'Make changes to your existing company',
//     icon: '🔄',
//     color: '#06B6D4',
//   },
//   {
//     id: 'annual-compliance',
//     name: 'Annual Compliance',
//     description: 'Mandatory annual filings and compliance',
//     icon: '📊',
//     color: '#14B8A6',
//   },
//   {
//     id: 'fundraising',
//     name: 'Fundraising & Growth',
//     description: 'Business growth and fundraising assistance',
//     icon: '🚀',
//     color: '#6366F1',
//   },
// ];

// export const services: Service[] = [
//   {
//     id: 'pvt-ltd-registration',
//     name: 'Private Limited Company Registration',
//     slug: 'private-limited-company-registration',
//     // ... (other properties are unchanged) ...
//     popular: true,

//     // --- MODIFIED DYNAMIC DATA ---
//     applicationForm: [
//       {
//         id: 'companyName1',
//         label: 'Proposed Company Name 1',
//         type: 'text',
//         placeholder: 'e.g., Apex Solutions Private Limited',
//         required: true,
//       },
//       {
//         id: 'companyName2',
//         label: 'Proposed Company Name 2 (Optional)',
//         type: 'text',
//         placeholder: 'e.g., Nova Tech Private Limited',
//         required: false,
//       },
//       {
//         id: 'businessActivity',
//         label: 'Brief Business Activity',
//         type: 'textarea',
//         placeholder: 'Describe what your company will do',
//         required: true,
//       },
//       // --- NEW DYNAMIC GROUP FOR DIRECTORS ---
//       {
//         id: 'directors', // This will be the name of the array in the form data
//         label: 'Director Details',
//         type: 'dynamic-group',
//         groupLabel: 'Director', // Used as a prefix (e.g., "Director 1")
//         min: 2,
//         max: 15,
//         addLabel: 'Add Another Director',
//         required: true, // This group is required
//         fields: [
//           {
//             id: 'name', // Becomes 'directors[0].name'
//             label: 'Full Name (as per PAN)',
//             type: 'text',
//             placeholder: 'Enter full name',
//             required: true,
//           },
//           {
//             id: 'email', // Becomes 'directors[0].email'
//             label: 'Email',
//             type: 'email',
//             placeholder: 'director@example.com',
//             required: true,
//           },
//           {
//             id: 'phone', // Becomes 'directors[0].phone'
//             label: 'Mobile Number',
//             type: 'tel',
//             placeholder: '+91 98765 43210',
//             required: true,
//           },
//         ],
//       },
//       // --- END OF DYNAMIC GROUP ---
//       {
//         id: 'registeredOfficeAddress',
//         label: 'Registered Office Address',
//         type: 'textarea',
//         placeholder: 'Full address including PIN code',
//         required: true,
//       },
//     ],
//     // You'll want to update 'requiredDocuments' to be dynamic too,
//     // but let's focus on the form first. This is a simple update:
//     requiredDocuments: [
//       {
//         id: 'directorPan', // This is the base ID
//         label: 'PAN Card for {name} (Director {index})', // Template label
//         description: 'Clear PDF or JPG copy for each director. Max 5MB.',
//         required: true,
//         dynamic: {
//           source: 'directors', // Matches 'id' of the dynamic-group in Step 1
//           nameKey: 'name', // Matches 'id' of the sub-field in Step 1
//         },
//       },
//       {
//         id: 'directorAadhaar', // Base ID
//         label: 'Aadhaar Card for {name} (Director {index})', // Template label
//         description: 'Front and back for each director. Clear PDF or JPG copy. Max 5MB.',
//         required: true,
//         dynamic: {
//           source: 'directors',
//           nameKey: 'name',
//         },
//       },
//       {
//         id: 'officeAddressProof', // This is a normal, static field
//         label: 'Registered Office Address Proof',
//         description:
//           'Latest Utility Bill (Electricity/Water) or Rental Agreement.',
//         required: true,
//         // No 'dynamic' property means it's static
//       },
//       {
//         id: 'nocFromOwner', // Static field
//         label: 'No Objection Certificate (NOC)',
//         description: 'NOC from the property owner if the office is rented.',
//         required: false,
//       },
//     ],
//     shortDescription:
//       'Register your Private Limited Company with complete legal compliance',
//     fullDescription:
//       'A Private Limited Company is one of the most popular business structures in India. It offers limited liability protection and is ideal for startups and growing businesses. Our expert team will handle the entire registration process seamlessly.',
//     price: {
//       govtFee: 500,
//       serviceFee: 1999,
//       total: 2499,
//     },
//     category: 'business-formation',
//     features: [
//       'Name Approval (RUN)',
//       'Digital Signature Certificate (DSC)',
//       'Director Identification Number (DIN)',
//       'Certificate of Incorporation',
//       'PAN & TAN',
//       'MOA & AOA Drafting',
//     ],
//     deliveryTime: '10-15 business days',
//     documentsRequired: [
//       'PAN Card of all Directors',
//       'Aadhaar Card of all Directors',
//       'Address Proof (Utility Bill/Rental Agreement)',
//       'Passport Size Photographs',
//       'Digital Signature of Directors',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Name Application',
//         description: 'Apply for LLP name approval',
//       },
//       {
//         step: 2,
//         title: 'DPIN Allocation',
//         description: 'Get Designated Partner Identification Number',
//       },
//       {
//         step: 3,
//         title: 'Filing',
//         description: 'File incorporation forms with ROC',
//       },
//       {
//         step: 4,
//         title: 'Incorporation',
//         description: 'Receive LLP incorporation certificate',
//       },
//     ],
//   },
//   // Business Formation 
//   {
//     id: 'llp-registration',
//     name: 'Limited Liability Partnership Registration',
//     slug: 'llp-registration',
//     shortDescription: 'Register your LLP with minimal compliance requirements',
//     fullDescription:
//       "LLP combines benefits of partnership and company. It's perfect for professional services and businesses with multiple partners.",
//     price: {
//       govtFee: 500,
//       serviceFee: 1999,
//       total: 2499,
//     },
//     category: 'business-formation',
//     features: [
//       'Name Reservation',
//       'DPIN for Partners',
//       'LLP Agreement Drafting',
//       'Certificate of Incorporation',
//       'PAN & TAN',
//     ],
//     deliveryTime: '10-12 business days',
//     documentsRequired: [
//       'PAN Card of Partners',
//       'Aadhaar Card of Partners',
//       'Address Proof',
//       'Photographs',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Name Application',
//         description: 'Apply for LLP name approval',
//       },
//       {
//         step: 2,
//         title: 'DPIN Allocation',
//         description: 'Get Designated Partner Identification Number',
//       },
//       {
//         step: 3,
//         title: 'Filing',
//         description: 'File incorporation forms with ROC',
//       },
//       {
//         step: 4,
//         title: 'Incorporation',
//         description: 'Receive LLP incorporation certificate',
//       },
//     ],
//     popular: false,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'opc-registration',
//     name: 'One Person Company Registration',
//     slug: 'one-person-company-registration',
//     shortDescription: 'Start your solo venture with OPC registration',
//     fullDescription:
//       'One Person Company allows a single entrepreneur to operate as a corporate entity with limited liability.',
//     price: {
//       govtFee: 500,
//       serviceFee: 1999,
//       total: 2499,
//     },
//     category: 'business-formation',
//     features: [
//       'Single Director Company',
//       'Limited Liability',
//       'DSC & DIN',
//       'Certificate of Incorporation',
//       'Nominee Declaration',
//     ],
//     deliveryTime: '10-15 business days',
//     documentsRequired: [
//       'PAN Card',
//       'Aadhaar Card',
//       'Address Proof',
//       'Photograph',
//       'Nominee Consent',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Documentation',
//         description: 'Collect and verify all required documents',
//       },
//       {
//         step: 2,
//         title: 'Name Approval',
//         description: 'Get company name approved',
//       },
//       {
//         step: 3,
//         title: 'DSC & DIN',
//         description: 'Obtain digital certificates',
//       },
//       {
//         step: 4,
//         title: 'Incorporation',
//         description: 'Complete registration and get certificate',
//       },
//     ],
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'sole-proprietorship',
//     name: 'Sole Proprietorship Registration',
//     slug: 'sole-proprietorship-registration',
//     shortDescription: 'Simplest form of business registration',
//     fullDescription:
//       'Sole Proprietorship is the easiest and most economical way to start a business in India.',
//     price: {
//       serviceFee: 999,
//       total: 999,
//     },
//     category: 'business-formation',
//     features: [
//       'GST Registration',
//       'Shop Act License',
//       'Current Account Opening',
//       'MSME/Udyam Registration',
//       'Business PAN',
//     ],
//     deliveryTime: '5-7 business days',
//     documentsRequired: [
//       'PAN Card',
//       'Aadhaar Card',
//       'Address Proof',
//       'Bank Statement',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Document Submission',
//         description: 'Submit required documents',
//       },
//       {
//         step: 2,
//         title: 'GST Registration',
//         description: 'Apply for GST number',
//       },
//       {
//         step: 3,
//         title: 'Licenses',
//         description: 'Obtain necessary licenses',
//       },
//       {
//         step: 4,
//         title: 'Completion',
//         description: 'Receive all certificates',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'startup-india',
//     name: 'Startup India Registration',
//     slug: 'startup-india-registration',
//     shortDescription: 'Get recognized as a startup and avail tax benefits',
//     fullDescription:
//       'Startup India registration provides various benefits including tax exemptions and easier compliance.',
//     price: {
//       serviceFee: 999,
//       total: 999,
//     },
//     category: 'business-formation',
//     features: [
//       'DPIIT Recognition',
//       'Tax Benefits (3 years)',
//       'Easy Compliance',
//       'IPR Benefits',
//       'Funding Opportunities',
//     ],
//     deliveryTime: '7-10 business days',
//     documentsRequired: [
//       'Company/LLP Certificate',
//       'PAN Card',
//       'Business Description',
//       'Pitch Deck',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Eligibility Check',
//         description: 'Verify startup eligibility criteria',
//       },
//       {
//         step: 2,
//         title: 'Application',
//         description: 'Submit application on Startup India portal',
//       },
//       {
//         step: 3,
//         title: 'Verification',
//         description: 'DPIIT verifies your application',
//       },
//       {
//         step: 4,
//         title: 'Recognition',
//         description: 'Get DPIIT recognition certificate',
//       },
//     ],
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'udyam-registration',
//     name: 'Udyam Registration (MSME)',
//     slug: 'udyam-registration',
//     shortDescription: 'Register as MSME and get government benefits',
//     fullDescription:
//       'Udyam Registration provides MSME certificate and enables access to various government schemes.',
//     price: {
//       serviceFee: 99,
//       total: 99,
//     },
//     category: 'business-formation',
//     features: [
//       'MSME Certificate',
//       'Bank Loan Benefits',
//       'Government Tenders',
//       'Subsidy Access',
//       'Lifetime Validity',
//     ],
//     deliveryTime: '2-3 business days',
//     documentsRequired: [
//       'Aadhaar Number',
//       'PAN Card',
//       'Business Details',
//       'Bank Account',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Registration',
//         description: 'Register on Udyam portal',
//       },
//       {
//         step: 2,
//         title: 'Details Submission',
//         description: 'Fill business details',
//       },
//       {
//         step: 3,
//         title: 'Verification',
//         description: 'OTP verification',
//       },
//       {
//         step: 4,
//         title: 'Certificate',
//         description: 'Download Udyam certificate',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },

//   // GST & Taxation
//   {
//     id: 'gst-registration',
//     name: 'GST Registration',
//     slug: 'gst-registration',
//     shortDescription: 'Get your business registered under GST',
//     fullDescription:
//       'GST registration is mandatory for businesses with turnover above ₹20 lakhs (₹10 lakhs for NE states).',
//     price: {
//       serviceFee: 9,
//       total: 9,
//     },
//     category: 'gst-taxation',
//     features: [
//       'GSTIN',
//       'GST Certificate',
//       'Input Tax Credit',
//       'Legal Recognition',
//       'Interstate Business',
//     ],
//     deliveryTime: '3-5 business days',
//     documentsRequired: [
//       'PAN Card',
//       'Aadhaar Card',
//       'Business Proof',
//       'Bank Account Details',
//       'Photographs',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Application',
//         description: 'Submit GST application with documents',
//       },
//       {
//         step: 2,
//         title: 'Verification',
//         description: 'GST officer verifies details',
//       },
//       {
//         step: 3,
//         title: 'ARN Generation',
//         description: 'Get Application Reference Number',
//       },
//       {
//         step: 4,
//         title: 'GSTIN',
//         description: 'Receive GST Identification Number',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'gst-filing',
//     name: 'GST Return Filing',
//     slug: 'gst-filing',
//     shortDescription: 'Monthly/Quarterly GST return filing service',
//     fullDescription:
//       'Regular GST return filing to maintain compliance and avoid penalties.',
//     price: {
//       serviceFee: 99,
//       total: 99,
//     },
//     category: 'gst-taxation',
//     features: [
//       'GSTR-1 Filing',
//       'GSTR-3B Filing',
//       'Input Tax Credit',
//       'Reconciliation',
//       'Timely Filing',
//     ],
//     deliveryTime: '2-3 business days',
//     documentsRequired: [
//       'Sales Invoices',
//       'Purchase Invoices',
//       'Previous Returns',
//       'Bank Statements',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Data Collection',
//         description: 'Collect sales and purchase data',
//       },
//       {
//         step: 2,
//         title: 'Preparation',
//         description: 'Prepare GST returns',
//       },
//       {
//         step: 3,
//         title: 'Review',
//         description: 'Review with client',
//       },
//       {
//         step: 4,
//         title: 'Filing',
//         description: 'File returns on GST portal',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'itr-individual',
//     name: 'Individual Income Tax Filing',
//     slug: 'individual-income-tax-filing',
//     shortDescription: 'File your personal income tax returns',
//     fullDescription:
//       'Professional ITR filing service for salaried individuals and professionals.',
//     price: {
//       serviceFee: 499,
//       total: 499,
//     },
//     category: 'gst-taxation',
//     features: [
//       'ITR-1 to ITR-4',
//       'Tax Calculation',
//       'Maximum Refund',
//       'Error-Free Filing',
//       'E-Verification',
//     ],
//     deliveryTime: '3-5 business days',
//     documentsRequired: [
//       'Form 16/16A',
//       'Salary Slips',
//       'Bank Statements',
//       'Investment Proofs',
//       'PAN Card',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Document Review',
//         description: 'Review all financial documents',
//       },
//       {
//         step: 2,
//         title: 'Tax Computation',
//         description: 'Calculate tax liability',
//       },
//       {
//         step: 3,
//         title: 'ITR Preparation',
//         description: 'Prepare income tax return',
//       },
//       {
//         step: 4,
//         title: 'Filing',
//         description: 'E-file and e-verify return',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },

//   // Intellectual Property
//   {
//     id: 'trademark-registration',
//     name: 'Trademark Registration',
//     slug: 'trademark-registration',
//     shortDescription: 'Protect your brand with trademark registration',
//     fullDescription:
//       'Register your trademark and get legal protection for your brand identity across India.',
//     price: {
//       govtFee: 4500,
//       serviceFee: 1499,
//       total: 5999,
//     },
//     category: 'intellectual-property',
//     features: [
//       'Trademark Search',
//       'Application Filing',
//       'Vienna Codification',
//       'Examination Report',
//       '10 Years Protection',
//       'Renewal Support',
//     ],
//     deliveryTime: '12-18 months',
//     documentsRequired: [
//       'Trademark Logo/Word',
//       'Applicant ID Proof',
//       'Business Proof',
//       'Address Proof',
//       'Authorization Letter',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Trademark Search',
//         description: 'Search for similar existing trademarks',
//       },
//       {
//         step: 2,
//         title: 'Application',
//         description: 'File trademark application',
//       },
//       {
//         step: 3,
//         title: 'Examination',
//         description: 'Trademark office examines application',
//       },
//       {
//         step: 4,
//         title: 'Registration',
//         description: 'Get trademark registration certificate',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'copyright-registration',
//     name: 'Copyright Registration',
//     slug: 'copyright-registration',
//     shortDescription: 'Protect your creative work legally',
//     fullDescription:
//       'Register copyright for your literary, artistic, musical, or software work.',
//     price: {
//       govtFee: 500,
//       serviceFee: 1499,
//       total: 1999,
//     },
//     category: 'intellectual-property',
//     features: [
//       'Literary Work',
//       'Artistic Work',
//       'Musical Work',
//       'Software Copyright',
//       'Lifetime Protection',
//       'Legal Evidence',
//     ],
//     deliveryTime: '6-8 months',
//     documentsRequired: [
//       'Work Sample',
//       'Applicant ID Proof',
//       'Address Proof',
//       'NOC (if required)',
//       'Authorization',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Work Review',
//         description: 'Review your creative work',
//       },
//       {
//         step: 2,
//         title: 'Application',
//         description: 'File copyright application',
//       },
//       {
//         step: 3,
//         title: 'Examination',
//         description: 'Copyright office examination',
//       },
//       {
//         step: 4,
//         title: 'Certificate',
//         description: 'Receive copyright certificate',
//       },
//     ],
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },

//   // Business Licenses
//   {
//     id: 'fssai-registration',
//     name: 'FSSAI Registration / License',
//     slug: 'fssai-registration',
//     shortDescription: 'Get FSSAI license for food business',
//     fullDescription:
//       'FSSAI registration is mandatory for all food businesses in India.',
//     price: {
//       serviceFee: 499,
//       total: 499,
//     },
//     category: 'business-licenses',
//     features: [
//       'Basic/State/Central License',
//       'Food Safety Compliance',
//       'Legal to Operate',
//       '1-5 Years Validity',
//       'Renewal Support',
//     ],
//     deliveryTime: '7-15 business days',
//     documentsRequired: [
//       'Business Registration',
//       'ID & Address Proof',
//       'Food Category List',
//       'Layout Plan',
//       'NOC from Municipality',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'License Type',
//         description: 'Determine FSSAI license category',
//       },
//       {
//         step: 2,
//         title: 'Application',
//         description: 'Submit application with documents',
//       },
//       {
//         step: 3,
//         title: 'Inspection',
//         description: 'FSSAI inspection (if required)',
//       },
//       {
//         step: 4,
//         title: 'License',
//         description: 'Receive FSSAI license',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
//   {
//     id: 'iso-certification',
//     name: 'ISO Certification',
//     slug: 'iso-certification',
//     shortDescription: 'Get ISO certification for quality standards',
//     fullDescription:
//       'ISO certification demonstrates your commitment to quality management systems.',
//     price: {
//       govtFee: 5000,
//       serviceFee: 999,
//       total: 5999,
//     },
//     category: 'business-licenses',
//     features: [
//       'ISO 9001:2015',
//       'Documentation Support',
//       'Audit Preparation',
//       'Certificate',
//       'Global Recognition',
//     ],
//     deliveryTime: '30-45 days',
//     documentsRequired: [
//       'Business Registration',
//       'Quality Manual',
//       'Process Documents',
//       'Organization Structure',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Gap Analysis',
//         description: 'Assess current quality systems',
//       },
//       {
//         step: 2,
//         title: 'Documentation',
//         description: 'Prepare quality documentation',
//       },
//       {
//         step: 3,
//         title: 'Audit',
//         description: 'External audit by certifying body',
//       },
//       {
//         step: 4,
//         title: 'Certification',
//         description: 'Receive ISO certificate',
//       },
//     ],
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },

//   // Business Contracts
//   {
//     id: 'nda-agreement',
//     name: 'Non-Disclosure Agreement (NDA)',
//     slug: 'nda-agreement',
//     shortDescription: 'Protect confidential business information',
//     fullDescription:
//       'NDA ensures your business secrets and confidential information remain protected.',
//     price: {
//       serviceFee: 999,
//       total: 999,
//     },
//     category: 'business-contracts',
//     features: [
//       'Customized Drafting',
//       'Legal Review',
//       'Mutual/Unilateral NDA',
//       'E-Stamp Paper',
//       'Digital Signing',
//     ],
//     deliveryTime: '2-3 business days',
//     documentsRequired: [
//       'Party Details',
//       'Business Information',
//       'Confidential Info Scope',
//       'Duration Required',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Requirement',
//         description: 'Understand NDA requirements',
//       },
//       {
//         step: 2,
//         title: 'Drafting',
//         description: 'Draft customized NDA',
//       },
//       {
//         step: 3,
//         title: 'Review',
//         description: 'Legal review and client approval',
//       },
//       {
//         step: 4,
//         title: 'Execution',
//         description: 'E-stamp and digital signing',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },

//   // Annual Compliance
//   {
//     id: 'company-annual-compliance',
//     name: 'Company Annual Compliance',
//     slug: 'company-annual-compliance',
//     shortDescription: 'Complete annual ROC filings for your company',
//     fullDescription:
//       'Ensure your company meets all annual compliance requirements including AOC-4, MGT-7, and ITR.',
//     price: {
//       serviceFee: 2999,
//       total: 2999,
//     },
//     category: 'annual-compliance',
//     features: [
//       'AOC-4 Filing',
//       'MGT-7 Filing',
//       'Annual Return',
//       'Financial Statements',
//       'Board Resolutions',
//     ],
//     deliveryTime: '15-20 business days',
//     documentsRequired: [
//       'Financial Statements',
//       'Bank Statements',
//       'Invoices',
//       'Board Minutes',
//       'Auditor Report',
//     ],
//     process: [
//       {
//         step: 1,
//         title: 'Document Collection',
//         description: 'Collect financial records',
//       },
//       {
//         step: 2,
//         title: 'Preparation',
//         description: 'Prepare annual returns',
//       },
//       {
//         step: 3,
//         title: 'Review',
//         description: 'Review with directors',
//       },
//       {
//         step: 4,
//         title: 'Filing',
//         description: 'File with ROC',
//       },
//     ],
//     popular: true,
//     // You must add applicationForm and requiredDocuments here for this service
//     applicationForm: [],
//     requiredDocuments: [],
//   },
// ];

// export const comboPlans: ComboPlan[] = [
//   {
//     id: 'startup-plan',
//     name: 'Startup Plan',
//     slug: 'startup-plan',
//     description:
//       'Perfect for new businesses and solo entrepreneurs starting their journey',
//     price: {
//       annually: 24999,
//       originalPrice: 45000,
//     },
//     features: [
//       'Business Registration (Any One)',
//       'GST Registration',
//       '3 Months GST Filing',
//       'Trademark Registration (1 Class)',
//       'Basic Accounting Setup',
//       '1 Business Agreement',
//       'Udyam/MSME Registration',
//       'Business Consultation (2 Hours)',
//       'Email & Phone Support',
//       'Priority Processing',
//     ],
//     includedServices: [
//       'sole-proprietorship',
//       'gst-registration',
//       'gst-filing',
//       'trademark-registration',
//       'udyam-registration',
//       'nda-agreement',
//     ],
//     popular: true,
//     bestFor: 'Solo entrepreneurs and small startups',
//     savings: 'Save ₹20,000',
//     icon: '🚀',
//   },
//   {
//     id: 'business-plan',
//     name: 'Business Plan',
//     slug: 'business-plan',
//     description:
//       'Comprehensive package for growing businesses with multiple compliance needs',
//     price: {
//       annually: 49999,
//       originalPrice: 95000,
//     },
//     features: [
//       'Private Limited / LLP Registration',
//       'GST Registration',
//       '12 Months GST Filing',
//       'Individual ITR Filing (2 Directors)',
//       'Trademark Registration (2 Classes)',
//       'Copyright Registration (1 Work)',
//       '3 Business Agreements',
//       'FSSAI / Trade License (Any One)',
//       'Annual ROC Compliance (1 Year)',
//       'Virtual CFO Support (Quarterly)',
//       'Business Consultation (5 Hours)',
//       'Dedicated Account Manager',
//       '24/7 Email & Phone Support',
//     ],
//     includedServices: [
//       'pvt-ltd-registration',
//       'llp-registration',
//       'gst-registration',
//       'gst-filing',
//       'itr-individual',
//       'trademark-registration',
//       'copyright-registration',
//       'fssai-registration',
//       'nda-agreement',
//       'company-annual-compliance',
//     ],
//     popular: false,
//     bestFor: 'Growing SMEs and established businesses',
//     savings: 'Save ₹45,000',
//     icon: '💼',
//   },
//   {
//     id: 'enterprise-plan',
//     name: 'Enterprise Plan',
//     slug: 'enterprise-plan',
//     description:
//       'Complete business solutions with unlimited support for enterprises',
//     price: {
//       annually: 99999,
//       originalPrice: 200000,
//     },
//     features: [
//       'Company Formation (Any Type)',
//       'GST Registration + Unlimited Filing',
//       'Corporate Tax Filing',
//       'ITR Filing (Up to 5 Directors)',
//       'Trademark Registration (5 Classes)',
//       'Copyright & Patent Registration',
//       'Unlimited Business Agreements',
//       'All Business Licenses',
//       'Complete Annual Compliance',
//       'Dedicated Virtual CFO',
//       'Legal Notice Handling',
//       'Company Changes (Unlimited)',
//       'Audit Support',
//       'Business Consultation (Unlimited)',
//       'Fundraising Assistance',
//       'Pitch Deck Preparation',
//       'Priority 24/7 Support',
//       'Dedicated Legal Team',
//     ],
//     includedServices: [
//       'pvt-ltd-registration',
//       'llp-registration',
//       'opc-registration',
//       'gst-registration',
//       'gst-filing',
//       'itr-individual',
//       'trademark-registration',
//       'copyright-registration',
//       'fssai-registration',
//       'iso-certification',
//       'nda-agreement',
//       'company-annual-compliance',
//     ],
//     popular: false,
//     bestFor: 'Large enterprises and high-growth companies',
//     savings: 'Save ₹100,000',
//     icon: '🏆',
//   },
// ];

// export const getServiceById = (id: string): Service | undefined => {
//   return services.find(service => service.id === id);
// };

// export const getServicesByCategory = (category: ServiceCategory): Service[] => {
//   return services.filter(service => service.category === category);
// };

// export const getCategoryInfo = (
//   categoryId: ServiceCategory
// ): CategoryInfo | undefined => {
//   return categories.find(cat => cat.id === categoryId);
// };

// export const getPopularServices = (): Service[] => {
//   return services.filter(service => service.popular);
// };

// export const getComboPlanById = (id: string): ComboPlan | undefined => {
//   return comboPlans.find(plan => plan.id === id);
// };

// export const getServiceBySlug = (slug: string): Service | undefined => {
//   return services.find(service => service.slug === slug);
// };