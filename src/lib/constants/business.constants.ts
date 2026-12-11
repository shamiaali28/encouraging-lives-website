// Single source of truth for Encouraging Lives CIC's contact and legal details.

export const BUSINESS = {
  legalName: 'Encouraging Lives CIC',
  shortName: 'Encouraging Lives',
  companyType: 'Registered Community Interest Company',
  companyNumber: '13808050',
  email: 'info@encouraginglives.co.uk',
  phone: {
    display: '0121 514 2126',
    tel: '+441215142126',
  },
  office: {
    full: '116 Yardley Road, Acocks Green, Birmingham B27 6LG',
    street: '116 Yardley Road, Acocks Green',
    locality: 'Birmingham',
    region: 'West Midlands',
    postcode: 'B27 6LG',
    country: 'GB',
  },
} as const;

export const PHONE_HREF = `tel:${BUSINESS.phone.tel}`;
export const EMAIL_HREF = `mailto:${BUSINESS.email}`;
