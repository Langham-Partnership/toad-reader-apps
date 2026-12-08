// jest-expo's setup mocks this module with its own factory, which wins over
// this file. To use it, pass a factory that loads it:
// jest.mock('expo-file-system/legacy', () =>
//   jest.requireActual('<path to>/__mocks__/expo-file-system/legacy'),
// );
export const readAsStringAsync = jest.fn();
export const downloadAsync = jest.fn();
export const getInfoAsync = jest.fn();
export const makeDirectoryAsync = jest.fn();
export const deleteAsync = jest.fn();
export const writeAsStringAsync = jest.fn();
