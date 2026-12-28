const plugin = (name, lang, about) => ({ name, lang, about, url: `https://github.com/KillovSky/${name}` });

export const projects = [
  { name: 'Iris', label: 'Íris', lang: 'TypeScript', url: 'https://github.com/KillovSky/Iris', page: 'https://killovsky.github.io/Iris',
    about: 'Bot de WhatsApp com sistema de plugins, terminal web e comandos de economia, jogos e utilidades.' },
  plugin('Ceres', 'Go', 'Plugin da Íris escrito em Go.'),
  plugin('Freya', 'C#', 'Plugin da Íris escrito em C#.'),
  plugin('Gaia', 'Assembly x86-64', 'Plugin da Íris em assembly. Sim, é sério.'),
  plugin('Juno', 'Java', 'Plugin da Íris escrito em Java.'),
  plugin('Minerva', 'Fortran', 'Plugin da Íris em Fortran 2018.'),
  plugin('Nyx', 'Shell', 'Plugin da Íris escrito em Shell.'),
  plugin('Vesta', 'Rust', 'Plugin da Íris escrito em Rust.'),
];
