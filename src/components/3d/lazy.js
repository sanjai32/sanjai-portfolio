import { lazy } from 'react'

/**
 * Every WebGL scene is code-split. Nothing three.js-shaped is downloaded until
 * a <Stage> containing one of these actually scrolls into range.
 */
export const HeroScene = lazy(() => import('./HeroScene'))
export const AboutObject = lazy(() => import('./AboutObject'))
export const ArchitectureScene = lazy(() => import('./ArchitectureScene'))
export const PdfScene = lazy(() => import('./PdfScene'))
export const ScrapingScene = lazy(() => import('./ScrapingScene'))
export const TechUniverse = lazy(() => import('./TechUniverse'))
export const NeuralNetwork = lazy(() => import('./NeuralNetwork'))
