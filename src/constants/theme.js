export const COLORS = {
  primary: '#33c758',
  backgroundLight: '#f6f8f6',
  backgroundDark: '#131f16',
  slate900: '#0f172a',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  red500: '#ef4444',
  amber500: '#f59e0b',
  blue500: '#3b82f6',
  white: '#ffffff',
  emergencyRed: '#ef4444',
  emergencyRedDark: '#7f1d1d',
};

export const MOCK_JUNCTIONS = [
  {
    id: '1',
    name: 'Junction A',
    status: 'online',
    espCount: 3,
    image: null,
  },
  {
    id: '2',
    name: 'Junction B',
    status: 'online',
    espCount: 5,
    image: null,
  },
  {
    id: '3',
    name: 'Junction C',
    status: 'offline',
    espCount: 2,
    image: null,
  },
];

export const MOCK_MESSAGES = [
  {id: '1', title: 'Stop', subtitle: 'Fixed high-intensity red display', type: 'red'},
  {id: '2', title: 'Wait for signal', subtitle: 'Cycling sequence enabled', type: 'red'},
  {id: '3', title: 'No Entry', subtitle: 'Restricted access protocol', type: 'red'},
  {id: '4', title: 'Don\'t Walk', subtitle: 'Pedestrian safety signal', type: 'red'},
];
