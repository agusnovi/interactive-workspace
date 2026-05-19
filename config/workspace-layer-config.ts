export const WORKSPACE_LAYER = {
  room: {
    width: 900,
  },

  desk: {
    width: 440,
    height: 600,
    bottom: 0,
    left: '50%',
    translateX: '-70%',
    zIndex: 20,
  },

  chair: {
    width: 450,
    height: 900,
    bottom: 100,
    left: '50%',
    translateX: '-70%',
    zIndex: 10,
  },

  monitor: {
    width: 260,
    height: 260,
    bottom: 245,
    left: '28%',
    translateX: '0',
    zIndex: 35,
  },

  lamp: {
    width: 155,
    height: 260,
    bottom: 260,
    left: '21%',
    translateX: '0',
    zIndex: 36,
  },

  plant: {
    width: 105,
    height: 180,
    bottom: 260,
    left: '48%',
    translateX: '0',
    zIndex: 37,
  },
} as const;
