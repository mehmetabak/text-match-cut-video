const EFFECT_TEMPLATES = {
  'ken-burns': [
    {
      id: 'cinematic-slow-zoom',
      name: 'Cinematic Slow Zoom',
      settings: {
        projectName: 'Cinematic Slow Zoom',
        formatPreset: '16:9',
        duration: 8,
        zoomRate: 0.035,
        zoomDirection: 'in',
        panStyle: 'center'
      }
    },
    {
      id: 'portrait-drift',
      name: 'Portrait Drift',
      settings: {
        projectName: 'Portrait Drift',
        formatPreset: '9:16',
        duration: 7,
        zoomRate: 0.025,
        zoomDirection: 'out',
        panStyle: 'right'
      }
    }
  ],
  'vhs-tape': [
    {
      id: 'home-video',
      name: 'Home Video',
      settings: {
        projectName: 'Home Video',
        formatPreset: '16:9',
        duration: 10,
        vhsTimestamp: true,
        scanlineFlicker: true,
        aberrationStrength: 1.5,
        trackingNoise: 'medium'
      }
    }
  ],
  'glitch-master': [
    {
      id: 'signal-break',
      name: 'Signal Break',
      settings: {
        projectName: 'Signal Break',
        formatPreset: '16:9',
        duration: 6,
        glitchIntensity: 0.8,
        rgbShift: 24,
        sliceRate: 12
      }
    }
  ],
  typewriter: [
    {
      id: 'terminal-intro',
      name: 'Terminal Intro',
      settings: {
        projectName: 'Terminal Intro',
        formatPreset: '16:9',
        duration: 8,
        typewriterText: '> INITIALIZING\n> READY',
        typingSpeed: 22,
        cursorStyle: 'block',
        typewriterMode: 'terminal',
        typewriterFontSize: 'large'
      }
    }
  ]
};

export function getEffectTemplates(type) {
  return EFFECT_TEMPLATES[type] || [];
}

export function getEffectTemplate(type, id) {
  return getEffectTemplates(type).find((template) => template.id === id) || null;
}
