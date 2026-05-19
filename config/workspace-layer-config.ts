export const WORKSPACE_LAYER = {
  room: {
    width: 1200,
    height: 700,
  },

  chair: {
    width: 450,
    height: 420,
    bottom: 90,
    left: '50%',
    zIndex: 10,
  },

  desk: {
    width: 520,
    height: 360,
    bottom: 175,
    left: '50%',
    zIndex: 20,
  },

  monitor: {
    width: 230,
    height: 220,
    bottom: 280,
    left: '50%',
    zIndex: 35,
  },

  lamp: {
    width: 140,
    height: 230,
    bottom: 245,
    left: '36%',
    zIndex: 36,
  },

  plant: {
    width: 100,
    height: 170,
    bottom: 295,
    left: '62%',
    zIndex: 37,
  },
} as const;
