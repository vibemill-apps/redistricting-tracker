export interface Metric {
  id: string;
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'red' | 'amber' | 'green';
}

ex interface StateUpdate {
  state: string;
  status: string;
  summary: string;
  date: string;
}

export const metrics: Metric[] = [
  { id: 'states', label: 'States Active', value: '14', change: '+3 since Jan', trend: 'up', color: 'amber' },
  { id: 'lawsuits', label: 'Active Lawsuits', value: '8', change: '+2 this month', trend: 'up', color: 'red' },
  { id: 'districts', label: 'Districts Redrawn', value: '23', change: 'mid-decade', trend: 'neutral', color: 'amber' },
  { id: 'voters', label: 'Voters Affected', value: '12M', change: 'estimate', trend: 'neutral', color: 'red' },
];

export const stateUpdates: StateUpdate[] = [
  { state: 'Virginia', status: 'Court Nullified', summary: 'VA Supreme Court nullified April referendum; Democrats appeal to US Supreme Court.', date: '2026-05-14' },
  { state: 'Louisiana', status: 'SCOTUS Ruling', summary: 'Supreme Court struck down majority-Black congressional district; new map pending.', date: '2026-05-10' },
  { state: 'Alabama', status: 'Special Session', summary: 'Legislature in special session; HB1 debated with vocal protests.', date: '2026-05-06' },
  { state: 'Tennessee', status: 'Map Proposed', summary: 'GOP plan to split Memphis district; protesters removed from hearings.', date: '2026-05-12' },
];

export const tableData = [
  { state: 'Virginia', action: 'Referendum nullified', court: 'State Supreme Court', impact: '12M voters uncertain' },
  { state: 'Louisiana', action: 'District struck down', court: 'US Supreme Court', impact: '1.5M Black voters' },
  { state: 'Alabama', action: 'New map pending', court: 'DC District Court', impact: '2M voters' },
  { state: 'Tennessee', action: 'Split District 9', court: 'Legislative action', impact: '600K voters' },
  { state: 'Georgia', action: 'Map challenged', court: 'Federal Court', impact: '3M voters' },
];

ex const timeline = [
  { date: '2026-05-14', event: 'Virginia Supreme Court nullifies referendum' },
  { date: '2026-05-10', event: 'Supreme Court strikes down Louisiana map' },
  { date: '2026-05-06', event: 'Alabama special session begins' },
  { date: '2026-04-28', event: 'Tennessee GOP unveils Memphis split plan' },
  { date: '2026-04-15', event: 'Trump urges mid-decade redistricting' },
];

ex const sources = [
  { name: 'NPR', url: 'https://www.npr.org/2026/05/14/nx-s1-5818507/redistricting-voters-louisiana-alabama-virginia' },
  { name: 'AP News', url: 'https://apnews.com/article/redistricting-congress-trump-voting-rights-b5e9ff37581e34e7083a429309c8e45e' },
  { name: 'New York Times', url: 'https://www.nytimes.com/interactive/2026/us/politics/midterms-house-maps-redistricting.html' },
  { name: 'PBS', url: 'https://www.pbs.org/newshour/politics/redistricting-war-accelerates-winner-take-all-politics-straining-american-democracy' },
];
// not sure why
// adjust
// fix later
// tweak
