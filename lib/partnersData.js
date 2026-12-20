/**
 * Hiring / placement partners.
 *
 * TRUST RULE: only entries with `approved: true` are ever rendered on the site.
 * Flip a flag to true ONLY after the company's HR contact has given written
 * permission to be named publicly. Do not add logos without the same approval.
 */

const partners = [
  { name: "Casagrand", sector: "Civil & Architecture", approved: true },

  // Pending written approval — hidden until `approved` is set to true.
  { name: "LTIMindtree", sector: "IT Services", approved: false },
  { name: "TCS", sector: "IT Services", approved: false },
  { name: "Cognizant", sector: "IT Services", approved: false },
  { name: "Hexaware", sector: "IT Services", approved: false },
  { name: "Verizon", sector: "Technology", approved: false },
  { name: "enGen Global", sector: "IT Services", approved: false },
  { name: "Ford", sector: "Automotive", approved: false },
  { name: "O'Reilly Auto Parts", sector: "Automotive", approved: false },
  { name: "InfoBeans", sector: "IT Services", approved: false },
  { name: "DHL", sector: "Logistics", approved: false },
];

export function getApprovedPartners() {
  return partners.filter((p) => p.approved);
}
