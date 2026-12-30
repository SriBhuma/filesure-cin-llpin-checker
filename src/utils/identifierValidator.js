
const STATE_CODES = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CG: 'Chhattisgarh',
  DD: 'Daman and Diu',
  DL: 'Delhi',
  DN: 'Dadra and Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TS: 'Telangana',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal'
}

const COMPANY_TYPES = {
  GOI: 'Union Government Company',
  SGC: 'State Government Company',
  PLC: 'Public Limited Indian Non-Government Company',
  PTC: 'Private Limited Indian Non-Government Company',
  FLC: 'Public Limited Foreign Company',
  FTC: 'Private Limited Foreign Company',
  ULL: 'Unlimited Liability Public Company',
  ULT: 'Unlimited Liability Private Company',
  GAP: 'Guarantee and Association Public Company',
  GAT: 'Guarantee and Association Private Company',
  NPL: 'Section 25 Company'
}

export function validateCIN(input) {
  const value = String(input || '').trim().toUpperCase()

  if (!value) {
    return {
      valid: false,
      error: 'CIN cannot be empty.'
    }
  }

  if (value.length !== 21) {
    return {
      valid: false,
      error: `CIN must contain exactly 21 characters. Received ${value.length}.`
    }
  }

  const pattern = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/
  const match = value.match(pattern)

  if (!match) {
    return {
      valid: false,
      error: 'Invalid CIN structure. Expected L/U + 5 digits + 2 letters + 4 digits + 3 letters + 6 digits.'
    }
  }

  const [
    ,
    listingStatus,
    industryCode,
    stateCode,
    year,
    companyCode,
    registrationNumber
  ] = match

  const incorporationYear = Number(year)
  const currentYear = new Date().getFullYear()

  if (incorporationYear > currentYear) {
    return {
      valid: false,
      error: `Incorporation year cannot be in the future: ${year}.`
    }
  }

  return {
    valid: true,
    identifier: value,
    entityType: 'Company',
    listingStatus: listingStatus === 'L' ? 'Listed' : 'Unlisted',
    industryCode,
    stateCode,
    state: STATE_CODES[stateCode] || 'State/UT code not mapped',
    incorporationYear,
    companyCode,
    companyType:
      COMPANY_TYPES[companyCode] || 'Other / Unclassified Company Type',
    registrationNumber
  }
}

export function validateLLPIN(input) {
  const value = String(input || '').trim().toUpperCase()

  if (!value) {
    return {
      valid: false,
      error: 'LLPIN cannot be empty.'
    }
  }

  // Remove an optional hyphen before checking the identifier.
  const normalizedValue = value.replace(/-/g, '')

  if (normalizedValue.length !== 7) {
    return {
      valid: false,
      error: 'LLPIN must contain 7 characters, excluding an optional hyphen.'
    }
  }

  const pattern = /^([A-Z]{3})(\d{4})$/
  const match = normalizedValue.match(pattern)

  if (!match) {
    return {
      valid: false,
      error: 'Invalid LLPIN structure. Expected 3 letters followed by 4 digits.'
    }
  }

  return {
    valid: true,
    identifier: normalizedValue,
    formattedIdentifier: `${match[1]}-${match[2]}`,
    entityType: 'Limited Liability Partnership',
    registrationCode: match[1],
    registrationNumber: match[2]
  }
}

export function validateIdentifier(input, type) {
  if (type === 'CIN') {
    return validateCIN(input)
  }

  if (type === 'LLPIN') {
    return validateLLPIN(input)
  }

  return {
    valid: false,
    error: 'Unsupported identification type.'
  }
}
