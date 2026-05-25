const STORAGE_KEY = 'translationApp:data';
const CURRENT_VERSION = 1;

const DEFAULT_DATA = {
  version: CURRENT_VERSION,
  history: []
};

export function loadData() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      return DEFAULT_DATA;
    }
    const data = JSON.parse(rawData);
    return migrateData(data);
  } catch (error) {
    console.error('Failed to load data from localStorage', error);
    return DEFAULT_DATA;
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to localStorage', error);
  }
}

function migrateData(data) {
  let migratedData = { ...data };
  
  if (!migratedData.version) {
    migratedData.version = 1;
    migratedData.history = migratedData.history || [];
  }

  // Future migrations can be added here
  // if (migratedData.version === 1) {
  //   migratedData.version = 2;
  //   // transform data
  // }

  return migratedData;
}
