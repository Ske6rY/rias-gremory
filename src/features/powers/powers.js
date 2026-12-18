// Ícones

import { Flame, Pentagon, Orbit, Feather } from 'lucide-react';

// Imagens

import destructionImage from '../../assets/images/powers/destruction.webp';
import magicImage from '../../assets/images/powers/magic.webp';
import teleportationImage from '../../assets/images/powers/teleportation.webp';
import wingsImage from '../../assets/images/powers/wings.webp';

// Habilidades

export const powers = [
    {
        id: 'destruction',

        number: '01',

        name: 'Destruição',

        title: 'Poder da Destruição',

        category: 'Magia hereditária',

        origin: 'Linhagem Bael',

        description:
            'Uma energia carmesim devastadora, herdada da linhagem Bael, capaz de aniquilar a matéria.',

        quote: 'Diante da energia carmesim, nada permanece.',

        color: '#ff244c',

        rgb: '255, 36, 76',

        image: destructionImage,

        icon: Flame,

        symbol: 'destruction',
    },

    {
        id: 'magic',

        number: '02',

        name: 'Círculos Mágicos',

        title: 'Manifestação Arcana',

        category: 'Magia demoníaca',

        origin: 'Herança demoníaca',

        description:
            'Formações mágicas que canalizam a energia demoníaca e permitem conjurar feitiços.',

        quote: 'Cada símbolo esconde um poder maior.',

        color: '#d4ae68',

        rgb: '212, 174, 104',

        image: magicImage,

        icon: Pentagon,

        symbol: 'magic',
    },

    {
        id: 'teleportation',

        number: '03',

        name: 'Teletransporte',

        title: 'Transcendência Espacial',

        category: 'Magia de transporte',

        origin: 'Magia demoníaca',

        description:
            'A capacidade de viajar entre lugares distantes por meio de círculos de transporte mágico.',

        quote: 'A distância é apenas uma ilusão.',

        color: '#b47cff',

        rgb: '180, 124, 255',

        image: teleportationImage,

        icon: Orbit,

        symbol: 'teleportation',
    },

    {
        id: 'wings',

        number: '04',

        name: 'Asas Demoníacas',

        title: 'Ascensão Demoníaca',

        category: 'Fisiologia demoníaca',

        origin: 'Herança demoníaca',

        description:
            'A manifestação de suas asas demoníacas, que lhe concedem a liberdade de voar.',

        quote: 'Nem os céus podem contê-la.',

        color: '#e43b59',

        rgb: '228, 59, 89',

        image: wingsImage,

        icon: Feather,

        symbol: 'wings',
    },
];
