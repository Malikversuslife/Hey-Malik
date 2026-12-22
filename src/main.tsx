import { Icon } from './components/Icon'
import { SocialLinks } from './components/SocialLinks'
import { AboutPage, ABOUT_SECTIONS } from './components/about/AboutPage'
import { ToolkitPage } from './components/toolkit/ToolkitPage'
import { HomePage } from './components/home/HomePage'
import { displayTitle, sentenceCase } from './components/work/ProductCase'
import './components/lab/lab-overlay.css'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createPortal } from 'react-dom'
import { Analytics } from '@vercel/analytics/react'
import { labExperiments, type LabExperiment } from './data/lab'
import { workProjects, type WorkProject } from './data/work'
import { productLogos } from './data/logos'
import { productCaseMeta } from './data/productCases'
import { brandProjects, brandingIndex } from './data/branding'
import { contact } from './data/contact'
import { sandboxExplorations, type SandboxExploration } from './data/sandbox'
import { PrimaProductCase } from './components/work/PrimaProductCase'
import { NomiProductCase } from './components/work/NomiProductCase'
import { HanyaProductCase } from './components/work/HanyaProductCase'
import { YousewireProductCase } from './components/work/YousewireProductCase'
import { AnansiProductCase } from './components/work/AnansiProductCase'
import { RoomwiseProductCase } from './components/work/RoomwiseProductCase'
import { FinlancerAppProductCase } from './components/work/FinlancerAppProductCase'
import { BrandCase } from './components/brand/BrandCase'
import { markInAppNavigation } from './components/CaseBackButton'
import { NewCaseShell } from './components/NewCaseShell'
import { ProjectsPage, type ProjectMode as ProjectsPageMode } from './components/projects/ProjectsPage'
import { ProjectDirectoryRail, SectionDirectoryRail } from './components/ContextualRail'
import './legacy.css'
import './components/shell/shell.css'
import { AppShell, ShellContext, type NavKey, type ShellTheme } from './components/shell/AppShell'

type ResponseMode = 'focus' | 'recompose' | 'connect' | 'divide' | 'sequence'
type HomeMode = 'home' | 'product' | 'branding' | 'lab' | 'sandbox' | 'about' | 'toolkit'
type ProjectMode = Exclude<HomeMode, 'home' | 'about' | 'toolkit'>
type Page = 'home' | 'about' | 'work' | 'workCaseStudy' | 'brandingCaseStudy' | 'lab' | 'labExperiment'
type PortfolioResponse = { terms: string[]; mode: ResponseMode; targets: string[]; route?: Page; routeTarget?: string; classification: { intent: string; evidence: string; representation: string } }

const responses: PortfolioResponse[] = [
  { terms: ["what are malik's strengths", 'what are maliks strengths', 'malik strengths', 'your strengths', 'strongest skill'], mode: 'recompose', targets: ['about-principles'], route: 'about', routeTarget: 'about-principles', classification: { intent: 'STRENGTHS', evidence: 'ABOUT + WORK', representation: 'RECOMPOSE' } },
  { terms: ['what makes malik different', 'what makes you different', 'why is malik different', 'unique about malik'], mode: 'recompose', targets: ['about-overview'], route: 'about', routeTarget: 'about-overview', classification: { intent: 'DIFFERENCE', evidence: 'ABOUT + WORK', representation: 'RECOMPOSE' } },
  { terms: ['what kind of designer is malik', 'what type of designer is malik', 'what kind of designer are you'], mode: 'recompose', targets: ['about-overview'], route: 'about', routeTarget: 'about-overview', classification: { intent: 'DESIGNER_TYPE', evidence: 'ABOUT', representation: 'RECOMPOSE' } },
  { terms: ['is malik an ai product designer', 'are you an ai product designer', 'malik ai product designer'], mode: 'connect', targets: ['about-principles'], route: 'about', routeTarget: 'about-principles', classification: { intent: 'AI_PRODUCT_DESIGNER', evidence: 'AI PRODUCT WORK', representation: 'CONNECT' } },
  { terms: ['how does malik use ai', 'how do you use ai', 'malik use ai'], mode: 'connect', targets: ['about-working-system'], route: 'about', routeTarget: 'about-working-system', classification: { intent: 'AI_USE', evidence: 'WORKING SYSTEM', representation: 'CONNECT' } },
  { terms: ['what is malik leadership style', "what is malik's leadership style", 'what is your leadership style', 'malik leadership style'], mode: 'recompose', targets: ['about-leadership'], route: 'about', routeTarget: 'about-leadership', classification: { intent: 'LEADERSHIP_STYLE', evidence: 'LEADERSHIP + IMPACT', representation: 'RECOMPOSE' } },
  { terms: ['can malik lead a design team', 'can you lead a design team', 'does malik lead design teams', 'design leadership'], mode: 'sequence', targets: ['about-leadership'], route: 'about', routeTarget: 'about-leadership', classification: { intent: 'LEADERSHIP', evidence: 'LEADERSHIP + EXPERIENCE', representation: 'SEQUENCE' } },
  { terms: ['what problems does malik solve best', 'what problems do you solve best', 'problems malik solves'], mode: 'connect', targets: ['about-principles'], route: 'about', routeTarget: 'about-principles', classification: { intent: 'PROBLEMS', evidence: 'WORK + PRINCIPLES', representation: 'CONNECT' } },
  { terms: ['does malik design brands too', 'do you design brands too', 'does malik do brand design'], mode: 'connect', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'BRAND_CAPABILITY', evidence: 'BRANDING WORK', representation: 'CONNECT' } },
  { terms: ['does malik code', 'can malik code', 'do you code', 'can you code'], mode: 'divide', targets: ['about-working-system'], route: 'about', routeTarget: 'about-working-system', classification: { intent: 'CODE', evidence: 'DESIGN + BUILD', representation: 'DIVIDE' } },
  { terms: ['what industries has malik worked in', 'what industries does malik work in', 'industries malik worked in', 'what industries have you worked in'], mode: 'recompose', targets: ['about-experience'], route: 'about', routeTarget: 'about-experience', classification: { intent: 'INDUSTRIES', evidence: 'EXPERIENCE', representation: 'RECOMPOSE' } },
  { terms: ['what has malik worked on recently', 'recent work', 'recent projects'], mode: 'sequence', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'RECENT_WORK', evidence: 'WORK INDEX', representation: 'SEQUENCE' } },
  { terms: ['what impact has malik had', 'what impact have you had', 'malik impact', 'design impact'], mode: 'sequence', targets: ['about-leadership'], route: 'about', routeTarget: 'about-leadership', classification: { intent: 'IMPACT', evidence: 'LEADERSHIP + EXPERIENCE', representation: 'SEQUENCE' } },
  { terms: ['how does malik approach a project', 'how do you approach a project', 'malik project process', 'design process'], mode: 'sequence', targets: ['about-working-system'], route: 'about', routeTarget: 'about-working-system', classification: { intent: 'PROCESS', evidence: 'WORKING SYSTEM', representation: 'SEQUENCE' } },
  { terms: ['is malik better at product or brand design', 'product or brand design', 'product vs brand design'], mode: 'divide', targets: ['about-overview'], route: 'about', routeTarget: 'about-overview', classification: { intent: 'PRODUCT_OR_BRAND', evidence: 'PRODUCT + BRAND', representation: 'DIVIDE' } },
  { terms: ['what role would suit malik best', 'best role for malik', 'what role suits malik', 'where would malik fit'], mode: 'recompose', targets: ['about-experience'], route: 'about', routeTarget: 'about-experience', classification: { intent: 'ROLE_FIT', evidence: 'ROLE + EXPERIENCE', representation: 'RECOMPOSE' } },
  { terms: ['what tools does malik use', 'what tools do you use', 'malik tools'], mode: 'focus', targets: ['about-working-system'], route: 'about', routeTarget: 'about-working-system', classification: { intent: 'TOOLS', evidence: 'WORKING SYSTEM', representation: 'FOCUS' } },
  { terms: ['what does malik do outside work', 'what do you do outside work', 'malik outside work'], mode: 'focus', targets: ['about-offline'], route: 'about', routeTarget: 'about-offline', classification: { intent: 'OFFLINE', evidence: 'ABOUT', representation: 'FOCUS' } },
  { terms: ["show me malik's best work", 'show me maliks best work', 'show me your best work', 'malik best work', 'best projects'], mode: 'focus', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'BEST_WORK', evidence: 'WORK INDEX', representation: 'FOCUS' } },
  { terms: ['show me ai product work', 'ai product work', 'ai projects'], mode: 'focus', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'AI_WORK', evidence: 'PRODUCT CASES', representation: 'FOCUS' } },
  { terms: ['show me fintech work', 'fintech work', 'fintech projects'], mode: 'focus', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'FINTECH_WORK', evidence: 'PRODUCT CASES', representation: 'FOCUS' } },
  { terms: ['show me complex systems', 'complex systems work', 'systems projects'], mode: 'connect', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'SYSTEMS_WORK', evidence: 'PRODUCT CASES', representation: 'CONNECT' } },
  { terms: ['show me mobile apps', 'mobile app work', 'mobile apps'], mode: 'focus', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'MOBILE_WORK', evidence: 'PRODUCT CASES', representation: 'FOCUS' } },
  { terms: ['show me website work', 'website work', 'web design work'], mode: 'focus', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'WEBSITE_WORK', evidence: 'PRODUCT + WEB', representation: 'FOCUS' } },
  { terms: ['finlancer app', 'finlancer mobile app', 'finlancer ios', 'finlancer product case study', 'finlancer money app'], mode: 'connect', targets: ['finlancer-app-problem'], route: 'workCaseStudy', routeTarget: 'finlancer-app-problem', classification: { intent: 'FINLANCER_APP', evidence: 'PRODUCT CASE', representation: 'CONNECT' } },
  { terms: ['roomwise', 'roomwise case study', 'roomwise prototype', 'measured floor plan', 'property app concept', 'furniture fit check'], mode: 'connect', targets: ['roomwise-problem'], route: 'workCaseStudy', routeTarget: 'roomwise-problem', classification: { intent: 'ROOMWISE', evidence: 'PRODUCT CASE 008', representation: 'CONNECT' } },
  { terms: ['anansi', 'anansi gallery', 'anansi case study', 'virtual gallery', 'immersive gallery', 'art discovery', '3d gallery'], mode: 'connect', targets: ['anansi-opportunity'], route: 'workCaseStudy', routeTarget: 'anansi-opportunity', classification: { intent: 'ANANSI_GALLERY', evidence: 'PRODUCT CASE 007', representation: 'CONNECT' } },
  { terms: ['nomi website', 'nomi marketing website', 'nomi web design'], mode: 'connect', targets: ['product-anchor'], route: 'home', routeTarget: 'product-anchor', classification: { intent: 'NOMI_WEBSITE', evidence: 'LIVE WEBSITE', representation: 'CONNECT' } },
  { terms: ['what branding does malik do', 'malik branding', 'brand design', 'branding practice', 'branding experience', 'visual identity', 'brand identity', 'packaging design', 'art direction'], mode: 'connect', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'BRANDING', evidence: 'BRANDING INDEX', representation: 'CONNECT' } },
  { terms: ['branding work', 'branding projects', 'brand projects', 'show me branding', 'show me brand work', 'what brands has malik designed', 'what branding has malik done'], mode: 'focus', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'BRANDING_WORK', evidence: 'BRANDING INDEX', representation: 'FOCUS' } },
  { terms: ['what is side b', 'tell me about side b', 'side b case study', 'side b branding', 'side b identity', 'side b packaging', 'old stuff new socks'], mode: 'connect', targets: ['sideb-premise'], route: 'brandingCaseStudy', routeTarget: 'sideb-premise', classification: { intent: 'SIDE_B', evidence: 'BRAND CASE 001', representation: 'CONNECT' } },
  { terms: ['the kim couture', 'kim couture'], mode: 'focus', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'KIM_COUTURE', evidence: 'BRANDING INDEX', representation: 'FOCUS' } },
  { terms: ['finlancer'], mode: 'focus', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'FINLANCER', evidence: 'BRANDING INDEX', representation: 'FOCUS' } },
  { terms: ['nomi branding', 'nomi visual identity', 'nomi brand identity'], mode: 'focus', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'NOMI_BRAND', evidence: 'BRANDING INDEX', representation: 'FOCUS' } },
  { terms: ['belsquared brand', 'belsquared branding', 'belsquared identity', 'belsquared packaging'], mode: 'focus', targets: ['branding-anchor'], route: 'home', routeTarget: 'branding-anchor', classification: { intent: 'BELSQUARED_BRAND', evidence: 'BRANDING INDEX', representation: 'FOCUS' } },
  { terms: ['what is yousewire', 'tell me about yousewire', 'malik do on yousewire', 'design fintech', 'personal and business differ', 'yousewire verification', 'transaction tiers', 'business payments', 'roles and permissions', 'approval workflows', 'design payroll', 'work with developers', 'consistency without uniformity'], mode: 'connect', targets: ['yousewire-contexts'], route: 'workCaseStudy', routeTarget: 'yousewire-contexts', classification: { intent: 'YOUSEWIRE', evidence: 'CASE 003', representation: 'CONNECT' } },
  { terms: ['what is hanya', 'tell me about hanya', 'hanya healthcare', 'ai in healthcare', 'design hanya', 'hanya handle safety', 'hanya diagnose', 'ai do in hanya', 'deterministic logic', 'test hanya', 'provider discovery'], mode: 'connect', targets: ['hanya-navigation-gap'], route: 'workCaseStudy', routeTarget: 'hanya-navigation-gap', classification: { intent: 'HANYA', evidence: 'CASE 002', representation: 'CONNECT' } },
  { terms: ['what is prima', 'prima', 'prima case study', 'prima project', 'design for trust', 'handle uncertainty', 'systems thinking example'], mode: 'connect', targets: ['prima-premise'], route: 'workCaseStudy', routeTarget: 'prima-premise', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['does prima use ai to verify', 'does ai verify', 'does ai verify cryptography', 'deterministic verification', 'probabilistic trust', 'ai assisted investigation', 'prima ai boundary', 'separate verification from ai', 'why separate verification from ai', 'ai in prima', 'ai product work', 'ai authority', 'ai explainability'], mode: 'connect', targets: ['prima-ai-boundary'], route: 'workCaseStudy', routeTarget: 'prima-ai-boundary', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['what is ai analysis confidence', 'ai confidence', 'prima ai confidence', 'ai probability meaning', 'confidence meaning prima', 'ai analysis confidence meaning'], mode: 'connect', targets: ['prima-investigator'], route: 'workCaseStudy', routeTarget: 'prima-investigator', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['what is verification replay', 'verification replay', 'replay', 'prima replay', 'inspectable event', 'where did verification fail', 'replay anatomy', 'prima replay experience'], mode: 'connect', targets: ['prima-replay'], route: 'workCaseStudy', routeTarget: 'prima-replay', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['failed vs indeterminate', 'indeterminate', 'not every failure means the same thing', 'prima indeterminate', 'indeterminate verification', 'evidence that cannot be verified'], mode: 'connect', targets: ['prima-uncertainty'], route: 'workCaseStudy', routeTarget: 'prima-uncertainty', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['what are trust policies', 'trust policies', 'prima trust policies', 'active paused disabled', 'merchant authority', 'can prima revoke', 'prima revoke credential', 'prima block did', 'merchant acceptance policy', 'merchant control stops at the merchant', 'paused policy', 'disabled policy'], mode: 'connect', targets: ['prima-merchant-authority'], route: 'workCaseStudy', routeTarget: 'prima-merchant-authority', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['is prima real', 'is prima real product', 'prima production', 'prima settlement real', 'prima prototype', 'connected prototype', 'does prima settle money', 'does prima use real ai', 'real did vc', 'prima frontend prototype', 'prima disclaimer', 'real blockchain'], mode: 'connect', targets: ['prima-boundary'], route: 'workCaseStudy', routeTarget: 'prima-boundary', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['what did malik learn', 'prima reflection', 'explainability', 'explainability vs simplification', 'right complexity', 'giving ai less authority', 'responsible ai design'], mode: 'connect', targets: ['prima-reflection'], route: 'workCaseStudy', routeTarget: 'prima-reflection', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['verification vs settlement', 'verification is not settlement', 'merchant authorization', 'settlement status', 'prima settlement', 'verification passed settlement', 'does verification auto settle', 'settlement separation'], mode: 'connect', targets: ['prima-observable'], route: 'workCaseStudy', routeTarget: 'prima-observable', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['operating system', 'prima operations', 'priority review', 'auto-clear rate', 'transactions blocked', 'ai operational summary', 'integrations', 'verification operating system', 'merchant verification os'], mode: 'connect', targets: ['prima-operating-system'], route: 'workCaseStudy', routeTarget: 'prima-operating-system', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['designing uncertainty', 'system knew what failed', 'human didnt know', 'verification architecture', 'system underneath', 'cashier operator investigator', 'what sits underneath'], mode: 'connect', targets: ['prima-system'], route: 'workCaseStudy', routeTarget: 'prima-system', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['evidence first explanation second', 'verification details', 'credential trust chain', 'trust chain', 'verification result', 'cryptographic proof', 'credential status', 'issuer status', 'investigation status', 'progressive disclosure'], mode: 'connect', targets: ['prima-evidence'], route: 'workCaseStudy', routeTarget: 'prima-evidence', classification: { intent: 'PRIMA', evidence: 'CASE 001', representation: 'CONNECT' } },
  { terms: ['nomi keep the learner in control', 'keep the learner in control', 'nomi algorithmic path', 'nomi trapped', 'does nomi force a path', 'nomi recommend not dictate', 'nomi recommendations follow', 'nomi never traps'], mode: 'connect', targets: ['nomi-principles'], route: 'workCaseStudy', routeTarget: 'nomi-principles', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['nomi practice', 'nomi feedback', 'nomi correct', 'nomi incorrect', 'nomi reinforcement', 'nomi adapts practice', 'nomi assessment', 'nomi continue practice'], mode: 'connect', targets: ['nomi-adapt'], route: 'workCaseStudy', routeTarget: 'nomi-adapt', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['nomi ai', 'nomi chatbot', 'nomi companion', 'nomi contextual ai', 'ai in nomi', 'what does nomi ai do', 'nomi artificial intelligence', 'nomi system vs'], mode: 'connect', targets: ['nomi-ai'], route: 'workCaseStudy', routeTarget: 'nomi-ai', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['nomi personality', 'nomi character', 'nomi mascot', 'nomi 3d', 'nomi visual system', 'nomi 404', 'nomi brand', 'nomi purple', 'curious nomi'], mode: 'connect', targets: ['nomi-brand'], route: 'workCaseStudy', routeTarget: 'nomi-brand', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['nomi implementation', 'nomi design system', 'nomi components', 'nomi tokens', 'nomi accessible', 'nomi tests', 'nomi validation', 'nomi build', 'validate nomi'], mode: 'connect', targets: ['nomi-reflection'], route: 'workCaseStudy', routeTarget: 'nomi-reflection', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['what is nomi', 'tell me about nomi', 'nomi', 'adaptive learning', 'learning companion', 'nomi adaptation', 'nomi adaptive loop'], mode: 'connect', targets: ['nomi-loop'], route: 'workCaseStudy', routeTarget: 'nomi-loop', classification: { intent: 'NOMI', evidence: 'CASE 004', representation: 'CONNECT' } },
  { terms: ['what has malik worked on', 'show me malik work', 'show me his work', 'what products has malik designed', 'what product work has malik done', 'show me his product work'], mode: 'focus', targets: ['work'], route: 'work', classification: { intent: 'WORK', evidence: 'WORK INDEX', representation: 'FOCUS' } },
  { terms: ['what is the lab', "what's in the lab", 'whats in the lab', 'malik experimenting', 'malik is experimenting', 'his experiments', 'show me his experiments', 'the lab', 'ai experiments', 'what does malik build with ai', 'what do you build with ai'], mode: 'focus', targets: ['lab'], route: 'lab', classification: { intent: 'LAB', evidence: 'LAB', representation: 'FOCUS' } },
  { terms: ['what is the sandbox', "what's in the sandbox", 'whats in the sandbox', 'design explorations', 'visual explorations', 'aesthetic designs', 'show me the sandbox'], mode: 'focus', targets: ['sandbox-anchor'], route: 'home', routeTarget: 'sandbox-anchor', classification: { intent: 'SANDBOX', evidence: 'SANDBOX', representation: 'FOCUS' } },
  { terms: ['how did malik get into product design', 'how did you get into product design', 'how did malik’s practice evolve', "how did malik's practice evolve", 'how did your practice evolve', 'background'], mode: 'sequence', targets: ['about-background'], route: 'about', routeTarget: 'about-background', classification: { intent: 'BACKGROUND', evidence: 'ABOUT', representation: 'SEQUENCE' } },
  { terms: ['how does malik work', 'how do you work', 'what tools does malik use', 'what tools do you use'], mode: 'connect', targets: ['about-working-system'], route: 'about', routeTarget: 'about-working-system', classification: { intent: 'WORKING SYSTEM', evidence: 'ABOUT', representation: 'CONNECT' } },
  { terms: ['what does malik care about', 'what do you care about'], mode: 'connect', targets: ['about-principles'], route: 'about', routeTarget: 'about-principles', classification: { intent: 'PRINCIPLES', evidence: 'ABOUT', representation: 'CONNECT' } },
  { terms: ['outside work', 'outside of work'], mode: 'focus', targets: ['about-offline'], route: 'about', routeTarget: 'about-offline', classification: { intent: 'OFFLINE', evidence: 'ABOUT', representation: 'FOCUS' } },
  { terms: ['tell me about malik', 'about malik', 'who is malik'], mode: 'recompose', targets: ['about'], route: 'about', classification: { intent: 'PROFILE', evidence: 'ABOUT', representation: 'RECOMPOSE' } },
  { terms: ['what does malik do', 'what do you do'], mode: 'recompose', targets: ['hero', 'capabilities'], classification: { intent: 'ROLE', evidence: 'CAPABILITIES', representation: 'RECOMPOSE' } },
  { terms: ['what ai tools', 'ai tools', 'ai agents', 'ai workflow', 'how does malik use ai', 'how do you use ai'], mode: 'connect', targets: ['capabilities'], classification: { intent: 'WORKFLOW', evidence: 'AI WORKFLOW', representation: 'CONNECT' } },
  { terms: ['how does malik think about ai', 'think about ai', 'ai', 'intelligence'], mode: 'connect', targets: ['thinking'], classification: { intent: 'PHILOSOPHY', evidence: 'THINKING', representation: 'CONNECT' } },
  { terms: ['design or code', 'design and code', 'frontend', 'implementation'], mode: 'divide', targets: ['capabilities'], classification: { intent: 'CAPABILITIES', evidence: 'DESIGN + BUILD', representation: 'DIVIDE' } },
  { terms: ['how does malik approach complexity', 'complexity', 'systems thinking', 'systems'], mode: 'connect', targets: ['thinking'], classification: { intent: 'APPROACH', evidence: 'THINKING', representation: 'CONNECT' } },
  { terms: ['where has malik worked', 'malik experience', 'his career', 'led design teams', 'did malik do at hng', 'malik do at emerj', 'how long has malik been designing'], mode: 'sequence', targets: ['about-experience'], route: 'about', routeTarget: 'about-experience', classification: { intent: 'EXPERIENCE', evidence: 'SELECTED EXPERIENCE', representation: 'SEQUENCE' } },
  { terms: ['why malik', 'why should', 'experience'], mode: 'sequence', targets: ['experience'], classification: { intent: 'EVOLUTION', evidence: 'EXPERIENCE', representation: 'SEQUENCE' } },
  { terms: ['contact', 'contact malik', 'email', 'linkedin', 'availability', 'available', 'talk'], mode: 'focus', targets: ['contact'], route: 'home', routeTarget: 'contact', classification: { intent: 'CONTACT', evidence: 'CONTACT', representation: 'FOCUS' } }
]

const principles = [
  ['01', 'MAKE INTELLIGENCE LEGIBLE.', 'People should understand what a system knows, what it does not, and why it is responding.', 'intelligence'],
  ['02', 'DESIGN UNCERTAINTY.', 'Intelligent products do not always have definitive answers. Design what happens when confidence is low.', 'uncertainty'],
  ['03', 'CONTEXT BEFORE AUTOMATION.', 'Automating the wrong interpretation only makes the wrong outcome faster.', 'context'],
  ['04', 'EARN TRUST BEFORE ASKING FOR ACTION.', 'Explain enough for people to make informed decisions.', 'trust'],
  ['05', 'PROTOTYPE THE SYSTEM, NOT ONLY THE SCREEN.', 'Interaction reveals assumptions static layouts hide.', 'prototype'],
  ['06', 'HUMANS STILL DECIDE.', 'AI can assist judgement. It should not quietly replace it.', 'human']
]
const stages = [
  ['2018–PRESENT', 'INDEPENDENT BRAND DESIGNER', 'BRAND IDENTITY / VISUAL DESIGN', 'origin'],
  ['2022', 'INDEPENDENT DESIGN CONSULTANT', 'FINTECH / SAAS / E-COMMERCE / WEB3', ''],
  ['2023', 'FOUNDING PRODUCT DESIGNER & VISUAL/BRAND DESIGNER', 'BELSQUARED', ''],
  ['2023', 'PRODUCT DESIGNER & VISUAL/BRAND DESIGNER', 'PYTHON NIGERIA', ''],
  ['2024', 'DESIGN MENTOR + TEAM LEAD', 'HNG TECH', ''],
  ['2025', 'PRODUCT DESIGN & VISUAL/BRAND DESIGN LEAD', 'EMERJ LLC', ''],
  ['2026', 'AI PRODUCT DESIGN', 'INTELLIGENT PRODUCTS + SYSTEMS', 'current']
]
const experienceRecords: [string, string, string, string, string[]][] = [
  ['OCT 2025–PRESENT', 'PRODUCT DESIGN LEAD', 'EMERJ LLC', 'SHERIDAN, WYOMING, UNITED STATES', ['Lead UX strategy and end-to-end design across a multi-product SaaS portfolio spanning fintech and e-commerce.', 'Contribute to products serving 4,000+ users through interaction models, flows, and enterprise-grade interfaces.', 'Present design direction to senior leadership and standardize component systems to improve delivery speed.', 'Partner with product managers and engineers from early concepts through implementation.']],
  ['JUL 2024–PRESENT', 'DESIGN MENTOR + TEAM LEAD', 'HNG TECH', 'REMOTE', ['Mentor more than 1,000 design interns through sprint-based product cycles and implementation-ready decisions.', 'Provide structured critique, design reviews, direction, and quality assurance across cross-functional teams.', 'Help teams ship live, usable products to thousands of users under high-pressure delivery timelines.']],
  ['DEC 2023–NOV 2025', 'PRODUCT DESIGNER & VISUAL/BRAND DESIGNER', 'PYTHON NIGERIA', 'LAGOS, NIGERIA', ['Led end-to-end UX/UI design for the PyCon Nigeria 2024 and 2025 websites, supporting 1,000+ visitors per event.', 'Designed event discovery, ticketing, speaker and session experiences and created reusable UI patterns.', 'Developed the conference identity across digital experiences, event graphics, merchandise, and campaign touchpoints.', 'Collaborated with developers and stakeholders through implementation, accessibility review, and usability feedback.']],
  ['FEB 2023–FEB 2025', 'FOUNDING PRODUCT DESIGNER', 'BELSQUARED INC.', 'ONTARIO, CANADA', ['Led the consumer e-commerce redesign serving 1,000+ customers, from information architecture through developer handoff.', 'Created the Belsquared identity and packaging system and carried it into the digital shopping experience.', 'Balanced customer needs and business objectives across shopping flows, visual systems, and campaign touchpoints.']],
  ['MAY 2022–PRESENT', 'INDEPENDENT DESIGN CONSULTANT', 'SELF-EMPLOYED', 'REMOTE', ['Partner with clients to design digital products across fintech, SaaS, e-commerce, and Web3.', 'Work across discovery, product thinking, UX flows, interface design, design systems, prototyping, and developer handoff.', 'Translate business requirements and complex workflows into clear, usable product experiences.']],
  ['2018–PRESENT', 'INDEPENDENT BRAND DESIGNER', 'SELF-EMPLOYED', '', ['Built brand identities and visual systems for businesses and independent clients.', 'Work across brand identity, visual direction, marketing design, packaging, print, digital applications, and broader brand experiences.', 'This remains an active part of Malik’s multidisciplinary design practice alongside product and digital experience design.']]
]
type AskAction = { label: string; href?: string; page?: Page; slug?: string; view?: HomeMode }
type AskMessage = { id: number; role: 'user' | 'assistant'; text: string; actions?: AskAction[]; followUps?: string[] }
type AskAnswer = { text: string; actions?: AskAction[]; followUps: string[] }
const askFollowUps: Record<string, string[]> = {
  ROLE: ['What product work has Malik done?', 'What branding projects are in the portfolio?', 'How did Malik’s practice evolve?'],
  PROFILE: ['What does Malik do?', 'What product work has Malik done?', 'What branding projects are in the portfolio?'],
  PHILOSOPHY: ['How does Malik use AI?', 'What does Malik care about?', 'What is Prima?'],
  WORKFLOW: ['How does Malik think about AI?', "What's in the Lab?", 'How does Malik work?'],
  CAPABILITIES: ['What product work has Malik done?', 'What branding projects are in the portfolio?', 'How does Malik work?'],
  APPROACH: ['How does Malik think about AI?', 'What did Malik learn?', 'What has Malik worked on?'],
  EXPERIENCE: ['What has Malik worked on?', 'How did Malik get into product design?', "What's in the Lab?"],
  EVOLUTION: ['What does Malik do?', 'Where has Malik worked?', 'What has Malik worked on?'],
  WORK: ['What is Prima?', 'What is Side B?', 'How does Malik think about AI?'],
  LAB: ['What has Malik worked on?', 'How does Malik think about AI?', 'What does Malik do?'],
  SANDBOX: ["What's in the Lab?", 'What branding projects are in the portfolio?', 'What does Malik do?'],
  CONTACT: ['What does Malik do?', "What's in the Lab?", 'What has Malik worked on?'],
  BACKGROUND: ['Where has Malik worked?', 'What does Malik do?', 'What has Malik worked on?'],
  PRINCIPLES: ['How does Malik think about AI?', 'What is Prima?', 'What did Malik learn?'],
  'WORKING SYSTEM': ['What AI tools does Malik use?', 'How does Malik think about AI?', "What's in the Lab?"],
  OFFLINE: ['What does Malik do?', "What's in the Lab?", 'What has Malik worked on?'],
  PRIMA: ['What is Nomi?', "What's in the Lab?", 'How does Malik think about AI?'],
  NOMI: ['What is Hanya?', "What's in the Lab?", 'What does Malik care about?'],
  HANYA: ['What is Yousewire?', "What's in the Lab?", 'What has Malik worked on?'],
  YOUSEWIRE: ['What is Prima?', "What's in the Lab?", 'What does Malik care about?'],
  ANANSI_GALLERY: ['What is Prima?', "What's in the Lab?", 'What has Malik worked on?'],
  ROOMWISE: ['How does Roomwise connect photos to the plan?', 'What does the Roomwise walkthrough show?', 'What product work has Malik done?'],
  FINLANCER_APP: ['How does Finlancer split a payment?', 'How did the brand shape the Finlancer app?', 'What product work has Malik done?'],
  BRANDING: ['What branding projects are in the portfolio?', 'What is Side B?', 'How did Malik get into product design?'],
  BRANDING_WORK: ['What is Side B?', 'What branding does Malik do?', 'Tell me about The Kim Couture.'],
  SIDE_B: ['What branding does Malik do?', 'What branding projects are in the portfolio?', 'Tell me about The Kim Couture.'],
  KIM_COUTURE: ['What is Side B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  FINLANCER: ['What is Side B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  NOMI_BRAND: ['What is Side B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  BELSQUARED_BRAND: ['What is Side B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?']
}
const askFallback: AskAnswer = { text: "I can answer from what's documented on this site: Malik's strengths, role fit, leadership, impact, product and branding work, AI practice, tools, process, experience, and published case studies.", followUps: ["What are Malik's strengths?", "Show me Malik's best work", 'What role would suit Malik best?'] }
const askAnswers: Record<string, AskAnswer> = {
  ROLE: { text: "I'm an AI Product Designer, Product Design Lead, and Brand Designer.\n\nOn the product side, I lead product thinking, UX, interaction, visual systems, prototyping, design systems, and AI product behaviour across complex SaaS, fintech, education, and healthcare experiences.\n\nOn the brand side, I build identities and visual languages across art direction, packaging, campaigns, print, product, and digital touchpoints.\n\nBoth parts of the practice are connected by the same goal: turning an idea into a clear, coherent system people can understand and experience.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }, { label: 'View résumé ↗', href: contact.resume }], followUps: askFollowUps.ROLE },
  STRENGTHS: { text: "My strongest skill is turning complicated ideas into clear, coherent experiences. I combine systems thinking, product strategy, interaction design, visual direction, and prototyping.\n\nI can move between the big picture and detailed interface decisions without losing sight of the user, the business, or what the team can realistically build.", actions: [{ label: 'See my principles ↗', page: 'about' }, { label: 'View product work ↗', page: 'home', view: 'product' }], followUps: ['What makes Malik different?', 'What problems does Malik solve best?', 'Can Malik lead a design team?'] },
  DIFFERENCE: { text: "I work across both product and brand design. That means I can shape how a product behaves, how it communicates, and how the complete experience feels.\n\nI also prototype and build, which helps me test decisions against real implementation constraints instead of stopping at static screens.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: ["What are Malik's strengths?", 'Does Malik code?', 'Is Malik better at product or brand design?'] },
  DESIGNER_TYPE: { text: "I'm a Product Design Lead and Brand Designer. My work spans product strategy, UX, interfaces, design systems, AI experiences, visual identity, campaigns, packaging, and digital brand experiences.\n\nI am most useful when a team needs strategic thinking and hands-on execution from the same designer.", actions: [{ label: 'Read about Malik ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ['What role would suit Malik best?', "What are Malik's strengths?", 'What makes Malik different?'] },
  AI_PRODUCT_DESIGNER: { text: "Yes. I design AI-assisted experiences with a focus on usefulness, trust, explainability, privacy, and human judgement.\n\nI use AI to support people and reduce complexity, rather than hiding important decisions behind automation. Prima, Nomi, and Hanya show different parts of that approach.", actions: [{ label: 'Open Prima ↗', page: 'workCaseStudy', slug: 'prima' }, { label: 'Open Nomi ↗', page: 'workCaseStudy', slug: 'nomi' }, { label: 'Open Hanya ↗', page: 'workCaseStudy', slug: 'hanya' }], followUps: ['How does Malik use AI?', 'How does Malik think about AI?', 'Show me AI product work'] },
  AI_USE: { text: "I use AI during research synthesis, concept exploration, prototyping, content testing, and implementation. The tools help me move faster, but I remain responsible for the product logic, user experience, and final design decisions.\n\nMy current workflow includes ChatGPT, Claude, Figma Make, Lovable, and OpenCode, chosen according to what the work needs.", actions: [{ label: 'See how I work ↗', page: 'about' }, { label: 'Open the Lab ↗', page: 'home', view: 'lab' }], followUps: ['Is Malik an AI product designer?', 'How does Malik think about AI?', "What's in the Lab?"] },
  LEADERSHIP_STYLE: { text: "I'm a hands-on player-coach. I give designers clear context and ownership, provide direct but constructive feedback, and stay close enough to implementation to protect the quality of the final experience.\n\nI lead through critique, shared systems, clear decisions, and active collaboration with product and engineering.", actions: [{ label: 'See leadership and impact ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ['Can Malik lead a design team?', 'What impact has Malik had?', 'Where has Malik worked?'] },
  LEADERSHIP: { text: "Yes. I lead product direction, present design decisions to stakeholders, review work, coordinate with product and engineering, and help teams establish reusable systems.\n\nI currently lead product design across a multi-product SaaS portfolio and have mentored more than 1,000 design interns through structured product sprints and critique.", actions: [{ label: 'See leadership and impact ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ["What is Malik's leadership style?", 'What impact has Malik had?', 'What role would suit Malik best?'] },
  PROBLEMS: { text: "I'm strongest when a product has complicated workflows, multiple user needs, unclear structure, or a brand that does not yet feel connected to the experience.\n\nI help teams simplify the system without removing what makes it useful, then turn the direction into testable flows, interfaces, and reusable patterns.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }], followUps: ["What are Malik's strengths?", 'Show me complex systems', 'How does Malik approach a project?'] },
  BRAND_CAPABILITY: { text: "Yes. I have worked in brand design since 2018, creating identities, visual systems, packaging, campaigns, merchandise, illustrations, and digital brand experiences.\n\nBrand design remains an active part of my practice alongside product work.", actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: ['What branding projects are in the portfolio?', 'Is Malik better at product or brand design?', 'What makes Malik different?'] },
  CODE: { text: "I work with HTML and CSS and use tools such as Framer, Webflow, Shopify, Lovable, and AI-assisted development environments.\n\nI do not position myself as a full-time engineer, but I can build working interfaces, test design decisions in the browser, and collaborate closely with developers.", actions: [{ label: 'See how I work ↗', page: 'about' }, { label: 'Open the Lab ↗', page: 'home', view: 'lab' }], followUps: ['What tools does Malik use?', 'What makes Malik different?', 'How does Malik approach a project?'] },
  INDUSTRIES: { text: "My experience includes fintech, SaaS, e-commerce, education, healthcare, events, Web3, art, and immersive digital experiences.\n\nAcross those industries, the common thread is making complex systems easier to understand, trust, and use.", actions: [{ label: 'View experience ↗', page: 'about' }, { label: 'View product work ↗', page: 'home', view: 'product' }], followUps: ['What has Malik worked on recently?', 'What problems does Malik solve best?', 'Where has Malik worked?'] },
  RECENT_WORK: { text: "Recent work includes Roomwise, Nomi, the Finlancer mobile app, Prima, Yousewire, Anansi Gallery, Hanya, and the Nomi website.\n\nThe portfolio also includes identity and campaign work for Finlancer, Belsquared, The Kim Couture, Side B, and Nomi.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: ["Show me Malik's best work", 'Show me AI product work', 'Show me fintech work'] },
  IMPACT: { text: "I have contributed to SaaS products serving more than 4,000 users, designed conference experiences supporting more than 1,000 visitors per event, helped redesign an e-commerce experience serving more than 1,000 customers, and mentored more than 1,000 design interns.\n\nI treat those figures as context for the scale of responsibility, not a substitute for explaining the design decisions behind the work.", actions: [{ label: 'See leadership and impact ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ['Can Malik lead a design team?', "What is Malik's leadership style?", 'Where has Malik worked?'] },
  PROCESS: { text: "I begin by understanding the people, problem, business context, and constraints. I simplify the system, prototype the important assumptions, evaluate what works, refine the experience, and stay involved through implementation.\n\nThe process is flexible, but the decisions remain grounded in evidence, feasibility, and the needs of the people using the product.", actions: [{ label: 'See how I work ↗', page: 'about' }], followUps: ['What tools does Malik use?', 'How does Malik use AI?', 'What problems does Malik solve best?'] },
  PRODUCT_OR_BRAND: { text: "The value comes from combining both. Product design helps me make an experience useful and understandable. Brand design helps me give it character, consistency, and a clear position.\n\nI can lead with either discipline, but the strongest work often happens when product behaviour and brand expression are designed as one system.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: ['What makes Malik different?', 'Does Malik design brands too?', 'What role would suit Malik best?'] },
  ROLE_FIT: { text: "I'm a strong fit for AI Product Designer, Senior Product Designer, Product Design Lead, or multidisciplinary Product and Brand Designer roles.\n\nI am especially useful when a team needs strategic thinking, systems design, visual judgement, and hands-on execution from the same person.", actions: [{ label: 'View experience ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ["What are Malik's strengths?", 'Can Malik lead a design team?', 'Is Malik available for work?'] },
  TOOLS: { text: "My toolkit includes Figma, Adobe Illustrator, Photoshop, Framer, Webflow, Shopify, Miro, Notion, HTML, CSS, ChatGPT, Claude, Lovable, OpenCode, and other prototyping tools.\n\nI choose tools according to the question the work needs to answer, not because every project needs the same process.", actions: [{ label: 'See how I work ↗', page: 'about' }, { label: 'Open the Lab ↗', page: 'home', view: 'lab' }], followUps: ['How does Malik use AI?', 'Does Malik code?', 'How does Malik approach a project?'] },
  BEST_WORK: { text: "I can point you toward the strongest work for what you care about. Choose an area and I will narrow the portfolio to the most relevant projects.", actions: [{ label: 'View all product work ↗', page: 'home', view: 'product' }, { label: 'View all branding work ↗', page: 'home', view: 'branding' }], followUps: ['Show me AI product work', 'Show me fintech work', 'Show me complex systems', 'Show me mobile apps', 'Show me website work', 'What branding projects are in the portfolio?'] },
  AI_WORK: { text: "For AI product design, start with Prima, Nomi, and Hanya. Prima explores explainable AI-assisted verification, Nomi uses contextual intelligence in adaptive learning, and Hanya applies AI carefully to healthcare navigation without pretending to diagnose.", actions: [{ label: 'Open Prima ↗', page: 'workCaseStudy', slug: 'prima' }, { label: 'Open Nomi ↗', page: 'workCaseStudy', slug: 'nomi' }, { label: 'Open Hanya ↗', page: 'workCaseStudy', slug: 'hanya' }], followUps: ['Is Malik an AI product designer?', 'How does Malik use AI?', "Show me Malik's best work"] },
  FINTECH_WORK: { text: "For fintech, look at Finlancer, Prima, and Yousewire. Together they cover freelancer money management, AI-assisted verification, and cross-border personal and business finance.", actions: [{ label: 'Open Finlancer ↗', page: 'workCaseStudy', slug: 'finlancer-app' }, { label: 'Open Prima ↗', page: 'workCaseStudy', slug: 'prima' }, { label: 'Open Yousewire ↗', page: 'workCaseStudy', slug: 'yousewire' }], followUps: ['Show me complex systems', 'What impact has Malik had?', "Show me Malik's best work"] },
  SYSTEMS_WORK: { text: "For complex systems, start with Prima, Yousewire, and Roomwise. They show how I structure verification operations, multi-context financial workflows, and the connection between property photos, measured plans, and spatial views.", actions: [{ label: 'Open Prima ↗', page: 'workCaseStudy', slug: 'prima' }, { label: 'Open Yousewire ↗', page: 'workCaseStudy', slug: 'yousewire' }, { label: 'Open Roomwise ↗', page: 'workCaseStudy', slug: 'roomwise' }], followUps: ['What problems does Malik solve best?', 'How does Malik approach a project?', "Show me Malik's best work"] },
  MOBILE_WORK: { text: "For mobile product work, start with Roomwise, the Finlancer app, and Hanya. They cover proptech, freelancer finance, and healthcare navigation across distinct mobile workflows.", actions: [{ label: 'Open Roomwise ↗', page: 'workCaseStudy', slug: 'roomwise' }, { label: 'Open Finlancer ↗', page: 'workCaseStudy', slug: 'finlancer-app' }, { label: 'Open Hanya ↗', page: 'workCaseStudy', slug: 'hanya' }], followUps: ['Show me fintech work', 'Show me AI product work', "Show me Malik's best work"] },
  WEBSITE_WORK: { text: "For website work, explore the Nomi website and Anansi Gallery. They show responsive product storytelling and an immersive art-discovery experience.", actions: [{ label: 'Visit Nomi website ↗', href: 'https://nomi-alpha-bay.vercel.app' }, { label: 'Open Anansi case study ↗', page: 'workCaseStudy', slug: 'anansi-gallery' }], followUps: ['Does Malik design brands too?', 'Does Malik code?', "Show me Malik's best work"] },
  PROFILE: { text: "I'm a Product & Brand Designer whose practice has expanded from visual identity into digital products, design leadership, complex systems, prototyping, and AI product design.\n\nI currently lead design across a multi-product SaaS portfolio serving 4,000+ users and mentor more than 1,000 design interns through structured product cycles. Brand work lets me shape meaning and consistency; product work lets me shape behaviour, usability, and the systems behind an experience.\n\nAI product designer · Product design lead · Brand designer · Systems oriented · Design + build", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }, { label: 'View résumé ↗', href: contact.resume }], followUps: askFollowUps.PROFILE },
  PHILOSOPHY: { text: "Design uncertainty.\nIntelligent products do not always have definitive answers. Design what happens when confidence is low.\n\nHumans still decide.\nAI can assist judgement. It should not quietly replace it.", followUps: askFollowUps.PHILOSOPHY },
  WORKFLOW: { text: "Think: ChatGPT / OpenAI / Claude\nDesign: Figma / Figma Make\nPrototype: Lovable\nBuild / iterate: Claude / OpenCode\n\nI use AI across the process, not as a substitute for the process.", followUps: askFollowUps.WORKFLOW },
  CAPABILITIES: { text: "Product: product thinking, UX, interaction, prototyping, visual systems, and design systems\nBrand: identity, visual language, art direction, packaging, campaigns, print, and digital applications\nBuild: HTML and CSS\n\nI move between meaning, behaviour, and implementation so the idea stays coherent from the first concept to the final experience.", followUps: askFollowUps.CAPABILITIES },
  APPROACH: { text: "Make intelligence legible.\nPeople should understand what a system knows, what it does not, and why it is responding.\n\nContext before automation.\nAutomating the wrong interpretation only makes the wrong outcome faster.", followUps: askFollowUps.APPROACH },
  'WORKING SYSTEM': { text: "Prototype the system, not only the screen.\nInteraction reveals assumptions static layouts hide.\n\nEarn trust before asking for action.\nExplain enough for people to make informed decisions.", followUps: askFollowUps['WORKING SYSTEM'] },
  PRINCIPLES: { text: "Trust & explainability: making enough of a system visible for people to make informed decisions.\nSystems thinking: looking for relationships, constraints and the effects that exist beyond one screen.\nHuman-centered AI: exploring intelligence that supports judgement rather than quietly replacing it.", followUps: askFollowUps.PRINCIPLES },
  BACKGROUND: { text: "I didn't really leave visual design behind. I kept adding new questions to it.\n\nVisual / Brand design → Product design → Product systems → Design leadership → Design + build → AI product design", followUps: askFollowUps.BACKGROUND },
  EXPERIENCE: { text: 'Oct 2025–present · Product Design Lead · Emerj LLC\nUX strategy and end-to-end design across a multi-product SaaS portfolio serving 4,000+ users.\n\nJul 2024–present · Design Mentor + Team Lead · HNG Tech\nStructured critique, sprint leadership, and mentorship for more than 1,000 design interns shipping products to thousands of users.\n\nDec 2023–Nov 2025 · Product Designer & Visual/Brand Designer · Python Nigeria\nPyCon Nigeria 2024 and 2025 experiences supporting 1,000+ visitors per event.\n\nFeb 2023–Feb 2025 · Founding Product Designer · Belsquared Inc.\nCommerce redesign and brand system serving 1,000+ customers.', actions: [{ label: 'Read the full story ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: askFollowUps.EXPERIENCE },
  WORK: { text: `Product work\n${workProjects.map(project => `${displayTitle(project.name)}: ${project.summary ?? project.category ?? project.status}`).join('\n')}\n\nBranding work\n${brandingIndex.map(project => `${displayTitle(project.title)}: ${project.descriptor}`).join('\n')}`, actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: askFollowUps.WORK },
  LAB: { text: 'The Lab is a collection of small experiments I use to explore how AI changes the way we design, build and interact with software.\n\nExperiments are currently in progress : new things will appear here as they are built.', actions: [{ label: 'Open the Lab ↗', page: 'lab' }], followUps: askFollowUps.LAB },
  SANDBOX: { text: `The Sandbox holds ${sandboxExplorations.length} aesthetic design explorations, including interface concepts, visual studies, and graphic compositions. They are presented as individual images without case studies.`, actions: [{ label: 'Open the Sandbox ↗', page: 'home', view: 'sandbox' }], followUps: askFollowUps.SANDBOX },
  CONTACT: { text: "Yes, I'm available for selected product design, brand identity, design leadership, and multidisciplinary projects.\n\nYou can email me at heymalik05@gmail.com or connect with me on LinkedIn. You can also open my résumé from the portfolio sidebar.", actions: [{ label: 'Email Malik ↗', href: 'mailto:heymalik05@gmail.com' }, { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/temitayo-l-74984b16a/' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ['What role would suit Malik best?', "What are Malik's strengths?", "Show me Malik's best work"] },
  EVOLUTION: { text: '2018–present · Independent Brand Designer\n2022 · Independent Design Consultant\n2023 · Founding Product Designer & Visual/Brand Designer · Belsquared\n2023 · Product Designer & Visual/Brand Designer · Python Nigeria\nJul 2024–present · Design Mentor + Team Lead · HNG Tech\nOct 2025–present · Product Design Lead · Emerj LLC\n2026 · AI product design: intelligent products + systems', followUps: askFollowUps.EVOLUTION },
  OFFLINE: { text: "I'm also a contemporary artist and digital illustrator. I explore visual ideas, write, mentor, and build small experiments.\n\nWhen I become overstimulated, I like to step away from the screen, touch grass, and return with a clearer head.", actions: [{ label: 'See Beyond Work ↗', page: 'about' }, { label: 'Open the Sandbox ↗', page: 'home', view: 'sandbox' }], followUps: ['What does Malik do?', "What's in the Lab?", 'What is the Sandbox?'] },
  PRIMA: { text: 'Prima is an AI-assisted verification operating system that helps merchants verify decentralized identities and credentials, investigate suspicious transactions, and make informed settlement decisions.\n\nIt explores a future where decentralized identity, Verifiable Credentials and digital currencies have become part of everyday retail payments.', actions: [{ label: 'Open Prima case study ↗', page: 'workCaseStudy', slug: 'prima' }], followUps: askFollowUps.PRIMA },
  NOMI: { text: 'Nomi is an adaptive learning product designed around a simple idea: learning should respond to the learner, not force every learner through the same path.\n\nPractice, progress, recommendations, and contextual AI work together to shape what the learner does next.', actions: [{ label: 'Open Nomi case study ↗', page: 'workCaseStudy', slug: 'nomi' }], followUps: askFollowUps.NOMI },
  HANYA: { text: 'An AI-assisted healthcare navigator that helps people understand what kind of care to seek next, without pretending to diagnose them.\n\nSafety means steering people toward appropriate care : guidance, not diagnosis.', actions: [{ label: 'Open Hanya case study ↗', page: 'workCaseStudy', slug: 'hanya' }], followUps: askFollowUps.HANYA },
  YOUSEWIRE: { text: 'A cross-border financial platform designed to help individuals and businesses hold, move, receive, convert, and manage money across currencies and payment networks.', actions: [{ label: 'Open Yousewire case study ↗', page: 'workCaseStudy', slug: 'yousewire' }], followUps: askFollowUps.YOUSEWIRE },
  ANANSI_GALLERY: { text: 'Anansi Gallery is an immersive art-discovery experience that connects a public catalogue with an explorable browser-based 3D gallery. Guests can encounter artworks spatially, read their stories, save favourites, and create keepsakes from a visit.\n\nThe published case study clearly separates the working frontend demonstration from social, messaging, and durable server features that would require a production backend.', actions: [{ label: 'Open Anansi Gallery case study ↗', page: 'workCaseStudy', slug: 'anansi-gallery' }, { label: 'Visit Anansi Gallery ↗', href: 'https://anansi-gallery.vercel.app/catalogue.html#home' }], followUps: askFollowUps.ANANSI_GALLERY },
  ROOMWISE: { text: 'Roomwise is a pre-launch property app concept for Nigeria. It keeps listing photos first, then links each room to its dimensions, a floor plan and a 3D view. The case study includes a full app walkthrough covering discovery, comparison and viewing requests. It does not include real listings, on-site measurement capture, bookings or payments.', actions: [{ label: 'Open Roomwise case study ↗', page: 'workCaseStudy', slug: 'roomwise' }], followUps: askFollowUps.ROOMWISE },
  FINLANCER_APP: { text: 'Finlancer is a pre-launch iOS money app for freelancers. The design connects income, expenses, clients, invoices, tax reserves, goals and multiple currencies. Each payment can show what is available, what is set aside for tax and what moves toward a goal, based on rules the user sets. The case study covers 108 screens across 11 flows and the shared design system.', actions: [{ label: 'Open Finlancer app case study ↗', page: 'workCaseStudy', slug: 'finlancer-app' }], followUps: askFollowUps.FINLANCER_APP },
  NOMI_WEBSITE: { text: 'The Nomi website turns an adaptive learning system into a clear, playful product story. It helps learners and parents understand how practice, progress, recommendations, and contextual AI work together before they enter the product.', actions: [{ label: 'Visit Nomi website', href: 'https://nomi-alpha-bay.vercel.app' }], followUps: askFollowUps.NOMI },
  BRANDING: { text: 'Malik has worked independently in brand design since 2018, alongside his product practice. His branding work covers identity systems, visual direction, packaging, print, campaign design, and digital applications.\n\nThe same systems thinking carries across both disciplines: establish a clear idea, build a visual language around it, and make it hold together across every touchpoint.', actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: askFollowUps.BRANDING },
  BRANDING_WORK: { text: `The published branding portfolio includes ${brandingIndex.map(project => displayTitle(project.title)).join(', ')}. Each project opens into an image-led case study.`, actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }, { label: 'Open Finlancer case study ↗', page: 'brandingCaseStudy', slug: 'finlancer' }], followUps: askFollowUps.BRANDING_WORK },
  SIDE_B: { text: 'Side B is a 2026 sock-label identity built around the idea “Old stuff. New socks.” Malik designed the brand identity, packaging, and art direction.\n\nEvery pair works like a cassette tape: it has a name, a number, a colour, and one old object with a story. The same tape label runs across five embroidered drops, their boxes and tags, the campaign, social stories, and the online shop.', actions: [{ label: 'Open Side B case study ↗', page: 'brandingCaseStudy', slug: 'side-b' }], followUps: askFollowUps.SIDE_B },
  KIM_COUTURE: { text: 'The Kim Couture is a 2022 fashion brand-identity project shaped through elegance, confidence, and a clear visual point of view. The published case study follows the system through identity, typography, campaign imagery, labels, packaging, social content, and lookbook applications.', actions: [{ label: 'Open The Kim Couture case study ↗', page: 'brandingCaseStudy', slug: 'the-kim-couture' }], followUps: askFollowUps.KIM_COUTURE },
  FINLANCER: { text: 'Finlancer is a 2026 brand identity for a money app for freelancers. It is built on one idea taken from the logo: one payment, three places. Every payment is split on arrival into what you can use, what is set aside for tax and what goes to your goals.\n\nThe case study follows the identity from the logo, colour and type to people with real app screens, posters, billboards, signage, stationery, a social profile and the app listing.', actions: [{ label: 'Open Finlancer case study ↗', page: 'brandingCaseStudy', slug: 'finlancer' }], followUps: askFollowUps.FINLANCER },
  NOMI_BRAND: { text: 'The Nomi brand is a 2026 identity for an AI learning companion for secondary-school students. It is built around the character, because Nomi is the tutor. Malik redrew the mascot as flat shapes with eight moods, paired it with a round wordmark, bright backgrounds and Nunito.\n\nThe case study follows the identity from the mascot, logo, colour and type to learning scenes, stickers, a hoodie, business cards, stories, posters and bus shelters.', actions: [{ label: 'Open Nomi brand case ↗', page: 'brandingCaseStudy', slug: 'nomi' }, { label: 'Open Nomi product case ↗', page: 'workCaseStudy', slug: 'nomi' }], followUps: askFollowUps.NOMI_BRAND },
  BELSQUARED_BRAND: { text: 'Belsquared is a 2023 brand identity and packaging project for Belsquared Foods, which makes authentic African chin-chin in Ontario, Canada. Malik designed its logo and packs as founding designer, then built a full brand world around them, with the line “A little crunch. A lot of happy.”\n\nThe logo is a frying pan, so the identity starts there. The case study covers the logo, colour, type and pattern, the three flavour packs, a supermarket shelf, a vending machine, delivery boxes, merchandise, street posters, a billboard and Instagram.', actions: [{ label: 'Open Belsquared case study ↗', page: 'brandingCaseStudy', slug: 'belsquared' }], followUps: askFollowUps.BELSQUARED_BRAND }
}

const normaliseAskText = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

const findAskResponse = (value: string) => {
  const normalisedValue = normaliseAskText(value)
  const searchableValue = ` ${normalisedValue} `
  let bestMatch: (typeof responses)[number] | undefined
  let bestScore = 0

  for (const response of responses) {
    for (const term of response.terms) {
      const normalisedTerm = normaliseAskText(term)
      if (!normalisedTerm || !searchableValue.includes(` ${normalisedTerm} `)) continue

      const wordCount = normalisedTerm.split(' ').length
      const score = (normalisedTerm === normalisedValue ? 10_000 : 0) + (wordCount * 100) + normalisedTerm.length
      if (score > bestScore) {
        bestMatch = response
        bestScore = score
      }
    }
  }

  return bestMatch
}

const askIntentSignals: Record<string, string[]> = {
  STRENGTHS: ['strength', 'strongest', 'best at', 'good at', 'excel', 'advantage', 'superpower'],
  DIFFERENCE: ['different', 'unique', 'stand out', 'why malik', 'why you', 'competitive advantage'],
  ROLE_FIT: ['good fit', 'hire', 'hiring', 'our team', 'our company', 'startup', 'position', 'role for', 'bring to the team', 'add to the team'],
  AI_PRODUCT_DESIGNER: ['ai product designer', 'artificial intelligence product', 'intelligent product', 'ai experience designer'],
  AI_USE: ['use ai', 'ai workflow', 'ai in the process', 'work with ai', 'ai assisted'],
  LEADERSHIP_STYLE: ['leadership style', 'manage designers', 'coach designers', 'give feedback', 'design critique'],
  LEADERSHIP: ['lead a team', 'lead design', 'design lead', 'mentor designers', 'manage a team', 'team leadership'],
  PROBLEMS: ['solve best', 'problem solving', 'complex workflow', 'complicated workflow', 'simplify complexity', 'ambiguous problem', 'complex system'],
  PRODUCT_OR_BRAND: ['product or brand', 'product vs brand', 'better at product', 'better at brand'],
  BRAND_CAPABILITY: ['brand identity', 'brand design', 'visual identity', 'packaging', 'campaign design', 'art direction'],
  CODE: ['code', 'coding', 'frontend', 'html', 'css', 'developer', 'engineering collaboration', 'work with engineers', 'work with developers'],
  IMPACT: ['impact', 'outcome', 'result', 'metric', 'scale', 'how many users', 'measurable'],
  PROCESS: ['process', 'approach a project', 'start a project', 'design approach', 'collaborate', 'stakeholder', 'handoff', 'work with engineers', 'work with developers'],
  TOOLS: ['tool', 'software', 'figma', 'photoshop', 'illustrator', 'framer', 'webflow', 'lovable', 'opencode'],
  INDUSTRIES: ['industry', 'industries', 'sector', 'domain experience', 'fintech experience', 'healthcare experience', 'education experience', 'saas experience', 'e commerce experience'],
  RECENT_WORK: ['recent work', 'recent project', 'latest work', 'current project'],
  BEST_WORK: ['best work', 'best project', 'strongest project', 'recommend a project', 'where should i start'],
  AI_WORK: ['ai project', 'ai work', 'artificial intelligence project'],
  FINTECH_WORK: ['fintech project', 'fintech work', 'financial product'],
  SYSTEMS_WORK: ['systems work', 'systems project', 'complex systems'],
  MOBILE_WORK: ['mobile app', 'ios app', 'mobile product'],
  WEBSITE_WORK: ['website', 'web design', 'marketing site'],
  OFFLINE: ['outside work', 'hobby', 'hobbies', 'artist', 'illustrator', 'touch grass', 'overstimulated'],
  CONTACT: ['contact', 'email', 'linkedin', 'available', 'availability', 'reach malik', 'talk to malik'],
  DESIGNER_TYPE: ['kind of designer', 'type of designer', 'design discipline', 'design specialism'],
  EXPERIENCE: ['career', 'experience', 'worked before', 'work history', 'background'],
  'WORKING SYSTEM': ['how he works', 'how malik works', 'how you work'],
  PROFILE: ['who is malik', 'tell me about malik', 'about malik'],
  ROLE: ['what does malik do', 'what do you do', 'malik role']
}

const inferAskIntent = (value: string) => {
  const normalised = normaliseAskText(value)
  const words = new Set(normalised.split(' ').filter(Boolean))
  let bestIntent: string | undefined
  let bestScore = 0

  for (const [intent, signals] of Object.entries(askIntentSignals)) {
    let score = 0
    for (const signal of signals) {
      const normalisedSignal = normaliseAskText(signal)
      const signalWords = normalisedSignal.split(' ').filter(Boolean)
      if (normalised.includes(normalisedSignal)) score += Math.max(2, signalWords.length + 1)
      else {
        const overlap = signalWords.filter(word => words.has(word)).length
        if (signalWords.length > 1 && overlap >= 2) score += overlap
      }
    }
    if (score > bestScore) {
      bestIntent = intent
      bestScore = score
    }
  }

  return bestScore >= 2 ? bestIntent : undefined
}

const projectAskAnswer = (project: WorkProject): AskAnswer => {
  const meta = productCaseMeta[project.slug]
  const details = meta
    ? `\n\nRole: ${meta.role}\nPlatform: ${meta.platform}\nProject type: ${meta.projectType}\nScope: ${meta.scope}`
    : ''
  return {
    text: `${displayTitle(project.name)}\n${project.summary ?? meta?.intro ?? project.category ?? 'Product design project.'}\n\nStatus: ${sentenceCase(project.status)}${details}`,
    actions: [{ label: `Open ${displayTitle(project.name)} case study ↗`, page: 'workCaseStudy', slug: project.slug }],
    followUps: ['What product work has Malik done?', "What's in the Lab?", 'What does Malik do?']
  }
}

const labAskAnswer = (experiment: LabExperiment): AskAnswer => ({
  text: `${displayTitle(experiment.title)}\n${experiment.summary}\n\n${experiment.experiment}\n\nTools: ${[...experiment.tools, ...(experiment.badges ?? []), experiment.aiTool].filter(Boolean).join(' · ')}\nStatus: ${sentenceCase(experiment.status)}`,
  actions: [
    { label: 'View in the Lab ↗', page: 'home', view: 'lab' },
    ...(experiment.liveUrl ? [{ label: `Open ${displayTitle(experiment.title)} ↗`, href: experiment.liveUrl } as AskAction] : [])
  ],
  followUps: ["What's in the Lab?", 'What product work has Malik done?', 'How does Malik use AI?']
})

const brandingAskAnswer = (project: typeof brandingIndex[number]): AskAnswer => {
  const full = brandProjects.find(item => item.slug === project.slug)
  return {
    text: `${displayTitle(project.title)}\n${full?.intro ?? `${project.descriptor}. This project is part of Malik’s branding portfolio.`}\n\nDiscipline: ${project.descriptor}\nStatus: ${project.caseStudy === 'live' ? 'Published case study' : 'Case study in preparation'}`,
    actions: project.caseStudy === 'live'
      ? [{ label: `Open ${displayTitle(project.title)} case study ↗`, page: 'brandingCaseStudy', slug: project.slug }]
      : [{ label: 'View branding work ↗', page: 'home', view: 'branding' }],
    followUps: ['What branding projects are in the portfolio?', 'What branding does Malik do?', 'What product work has Malik done?']
  }
}

const workIndexAskAnswer = (): AskAnswer => ({
  text: `Product work\n${workProjects.map(project => `${displayTitle(project.name)}: ${project.summary ?? project.category ?? project.status}`).join('\n')}`,
  actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }],
  followUps: workProjects.slice(0, 3).map(project => `What is ${displayTitle(project.name)}?`)
})

const labIndexAskAnswer = (): AskAnswer => ({
  text: `The Lab is where Malik publishes focused experiments built to answer specific product and interaction questions.\n\n${labExperiments.map(experiment => `${displayTitle(experiment.title)}: ${experiment.summary}`).join('\n\n')}`,
  actions: [{ label: 'Open the Lab ↗', page: 'home', view: 'lab' }],
  followUps: labExperiments.slice(0, 3).map(experiment => `What is ${displayTitle(experiment.title)}?`)
})

const resolvePortfolioAnswer = (value: string, intent?: string): AskAnswer | undefined => {
  const normalised = normaliseAskText(value)
  const isGeneralProjectQuestion = (name: string, slug: string) => {
    const projectName = normaliseAskText(name)
    const projectSlug = normaliseAskText(slug)
    return normalised === projectName || normalised === projectSlug || normalised.includes(`what is ${projectName}`) || normalised.includes(`tell me about ${projectName}`) || normalised.includes(`${projectName} case study`) || !intent
  }
  const products = [...workProjects].sort((a, b) => b.name.length - a.name.length)
  const product = products.find(item => (normalised.includes(normaliseAskText(item.name)) || normalised.includes(normaliseAskText(item.slug))) && isGeneralProjectQuestion(item.name, item.slug))
  if (product) return projectAskAnswer(product)

  const experiment = labExperiments.find(item => (normalised.includes(normaliseAskText(item.title)) || normalised.includes(normaliseAskText(item.slug))) && isGeneralProjectQuestion(item.title, item.slug))
  if (experiment) return labAskAnswer(experiment)

  const brand = [...brandingIndex].sort((a, b) => b.title.length - a.title.length).find(item => (normalised.includes(normaliseAskText(item.title)) || normalised.includes(normaliseAskText(item.slug))) && isGeneralProjectQuestion(item.title, item.slug))
  if (brand) return brandingAskAnswer(brand)

  if (intent === 'WORK') return workIndexAskAnswer()
  if (intent === 'LAB') return labIndexAskAnswer()
  if (intent === 'SANDBOX') return askAnswers.SANDBOX
  if (intent === 'BRANDING_WORK') return {
    text: `Branding work\n${brandingIndex.map(item => `${displayTitle(item.title)}: ${item.descriptor}`).join('\n')}`,
    actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }],
    followUps: brandingIndex.slice(0, 3).map(item => `Tell me about ${displayTitle(item.title)}.`)
  }
  return undefined
}
const ASK_SUGGESTIONS = ["What are Malik's strengths?", 'What makes Malik different?', 'Is Malik an AI product designer?', 'Can Malik lead a design team?', "Show me Malik's best work", 'Is Malik available for work?']
const HOME_VIEWS: Record<string, HomeMode> = { work: 'product', branding: 'branding', about: 'about', lab: 'lab', sandbox: 'sandbox' }
const normalizeLegacyTopLevel = () => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const view = HOME_VIEWS[path]
  if (!view) return false
  window.history.replaceState(null, '', `/?view=${view}`)
  return true
}
const routeFromPath = () => {
  if (normalizeLegacyTopLevel()) return { page: 'home' as Page }
  const segments = window.location.pathname.split('/').filter(Boolean)
  if (segments[0] === 'work' && segments[1] && workProjects.some(project => project.slug === segments[1] && project.hasCaseStudy)) return { page: 'workCaseStudy' as Page, slug: segments[1] }
  if (segments[0] === 'branding' && segments[1] && brandingIndex.some(project => project.slug === segments[1])) return { page: 'brandingCaseStudy' as Page, slug: segments[1] }
  if (segments[0] === 'lab' && segments[1] && labExperiments.some(experiment => experiment.slug === segments[1])) { window.history.replaceState(null, '', `/?view=lab&lab=${segments[1]}`); return { page: 'home' as Page } }
  if (segments.length) {
    const view: HomeMode = segments[0] === 'branding' ? 'branding' : segments[0] === 'lab' ? 'lab' : segments[0] === 'sandbox' ? 'sandbox' : 'product'
    window.history.replaceState(null, '', `/?view=${view}`)
  }
  return { page: 'home' as Page }
}

const scrollDestinationToTop = () => {
  const reset = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    document.querySelectorAll<HTMLElement>('.app-scroll').forEach(element => element.scrollTo({ top: 0, left: 0, behavior: 'auto' }))
  }
  reset()
  window.requestAnimationFrame(() => {
    reset()
    window.requestAnimationFrame(reset)
  })
}

type PortfolioTheme = 'light' | 'dark'
const initialTheme: PortfolioTheme = (() => {
  try {
    const saved = localStorage.getItem('m:portfolio-theme-choice')
    if (saved === 'dark' || saved === 'light') return saved
  } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
})()
document.documentElement.dataset.theme = initialTheme

function App() {
  const [route, setRoute] = useState(routeFromPath)
  const [theme, setTheme] = useState<PortfolioTheme>(initialTheme)
  const [clickMuted, setClickMuted] = useState(() => localStorage.getItem('m:click-muted') === 'true')
  const clickAudioContext = useRef<AudioContext | null>(null)
  const page = route.page
  const [askOpen, setAskOpen] = useState(false)
  const [askClosing, setAskClosing] = useState(false)
  const [askInput, setAskInput] = useState('')
  const [askInterpreting, setAskInterpreting] = useState(false)
  const [askMessages, setAskMessages] = useState<AskMessage[]>([])
  const askInputRef = useRef<HTMLInputElement>(null)
  const askBodyRef = useRef<HTMLDivElement>(null)
  const askReturnEl = useRef<HTMLElement | null>(null)
  const askCloseTimer = useRef<number | null>(null)
  const askMsgId = useRef(0)
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const navigate = (next: Page, target?: string, slug?: string, view?: HomeMode) => {
    markInAppNavigation()
    const homeView = next === 'work' ? 'product' : next === 'about' ? 'about' : next === 'lab' ? 'lab' : null
    if (homeView) { navigate('home', target, undefined, homeView); return }
    const path = next === 'home' ? (view ? `/?view=${view}` : '/') : next === 'workCaseStudy' ? `/work/${slug}` : next === 'brandingCaseStudy' ? `/branding/${slug}` : next === 'labExperiment' ? `/lab/${slug}` : `/${next}`
    window.history.pushState(null, '', path)
    setRoute({ page: next, slug })
    scrollDestinationToTop()
  }
  const openAsk = (focus = true) => {
    if (askCloseTimer.current !== null) window.clearTimeout(askCloseTimer.current)
    askCloseTimer.current = null
    askReturnEl.current = document.activeElement as HTMLElement | null
    setAskClosing(false)
    setAskOpen(true)
    if (focus) window.setTimeout(() => askInputRef.current?.focus(), 140)
  }
  const closeAsk = () => {
    const returnTo = askReturnEl.current
    if (reducedMotion()) {
      setAskOpen(false)
      setAskClosing(false)
      window.setTimeout(() => returnTo?.focus(), 0)
      return
    }
    if (askClosing) return
    setAskClosing(true)
    askCloseTimer.current = window.setTimeout(() => {
      setAskOpen(false)
      setAskClosing(false)
      askCloseTimer.current = null
      returnTo?.focus()
    }, 700)
  }
  const resetAsk = () => { setAskMessages([]); setAskInterpreting(false); setAskInput('') }
  const askQuestion = (raw: string) => {
    const value = raw.trim()
    if (!value || askInterpreting || !askOpen) return
    setAskMessages(previous => [...previous, { id: ++askMsgId.current, role: 'user', text: value }])
    setAskInput('')
    const match = findAskResponse(value)
    const intent = match?.classification.intent ?? inferAskIntent(value)
    setAskInterpreting(true)
    window.setTimeout(() => {
      setAskInterpreting(false)
      const answer = resolvePortfolioAnswer(value, intent) ?? (intent ? askAnswers[intent] ?? askFallback : askFallback)
      setAskMessages(previous => [...previous, { id: ++askMsgId.current, role: 'assistant', text: answer.text, actions: answer.actions, followUps: answer.followUps }])
    }, 480)
  }
  const askAction = (action: AskAction) => {
    if (action.href) window.open(action.href, '_blank', 'noreferrer')
    else if (action.page) navigate(action.page, undefined, action.slug, action.view)
    closeAsk()
  }
  const submit = askQuestion
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    const playClick = () => {
      if (clickMuted) return
      try {
        const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        const context = clickAudioContext.current ?? new AudioCtx()
        clickAudioContext.current = context
        if (context.state === 'suspended') void context.resume()
        const now = context.currentTime
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(920, now)
        oscillator.frequency.exponentialRampToValueAtTime(540, now + .035)
        gain.gain.setValueAtTime(.0001, now)
        gain.gain.exponentialRampToValueAtTime(.055, now + .003)
        gain.gain.exponentialRampToValueAtTime(.0001, now + .045)
        oscillator.connect(gain).connect(context.destination)
        oscillator.start(now)
        oscillator.stop(now + .05)
      } catch { /* audio is a progressive enhancement */ }
    }
    document.addEventListener('click', playClick, true)
    return () => document.removeEventListener('click', playClick, true)
  }, [clickMuted])
  const toggleClickSound = () => setClickMuted(previous => {
    const next = !previous
    localStorage.setItem('m:click-muted', String(next))
    return next
  })
  useEffect(() => {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystemTheme = (event: MediaQueryListEvent) => {
      try { if (localStorage.getItem('m:portfolio-theme-choice')) return } catch { /* storage unavailable */ }
      setTheme(event.matches ? 'dark' : 'light')
    }
    systemTheme.addEventListener('change', followSystemTheme)
    return () => systemTheme.removeEventListener('change', followSystemTheme)
  }, [])
  useEffect(() => {
    scrollDestinationToTop()
  }, [route.page, route.slug])
  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (askOpen) askInputRef.current?.focus(); else openAsk() }
      if (event.key === 'Escape') { if (askOpen) closeAsk() }
    }
    const onPopState = () => { setRoute(routeFromPath()) }
    window.addEventListener('keydown', onKey); window.addEventListener('popstate', onPopState)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('popstate', onPopState) }
  }, [askOpen])
  useEffect(() => {
    if (!askOpen) return
    const focusTimer = window.setTimeout(() => askInputRef.current?.focus(), 140)
    return () => window.clearTimeout(focusTimer)
  }, [askOpen])
  useEffect(() => () => {
    if (askCloseTimer.current !== null) window.clearTimeout(askCloseTimer.current)
  }, [])
  useEffect(() => {
    const body = askBodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [askMessages, askInterpreting])
  const handleIntelligentMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion() || event.pointerType !== 'mouse') return
    const speed = Math.min(1, (Math.abs(event.movementX) + Math.abs(event.movementY)) / 26)
    event.currentTarget.style.setProperty('--tilt', `${(event.clientX % 15 - 7) * speed * .16}deg`); event.currentTarget.style.setProperty('--stretch', `${1 + speed * .035}`)
  }
  const caseBack = (view: HomeMode) => () => navigate('home', undefined, undefined, view)
  const shellSettings = {
    theme,
    setTheme: (next: ShellTheme) => {
      try { localStorage.setItem('m:portfolio-theme-choice', next) } catch { /* storage unavailable */ }
      setTheme(next)
    },
    soundOn: !clickMuted,
    toggleSound: toggleClickSound,
    goTo: (key: NavKey) => {
      markInAppNavigation()
      window.history.pushState(null, '', `/#${key}`)
      setRoute({ page: 'home' })
      scrollDestinationToTop()
    }
  }
  return <ShellContext.Provider value={shellSettings}><main className={page !== 'home' ? `page-${page}` : ''}>
    {page === 'home' && <HomeShell key={new URLSearchParams(window.location.search).get('view') ?? 'product'} onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} onBrandProjectOpen={slug => navigate('brandingCaseStudy', undefined, slug)} />}{false && <><section className="hero" id="hero"><div className="hero-title" aria-label="I design intelligent products for human decisions"><span>I DESIGN</span><span className="intelligent" onPointerMove={handleIntelligentMove}>INTELLIGENT</span><span>PRODUCTS</span><span>FOR HUMAN <em>decisions.</em></span></div><div className="role-response"><div>PRODUCT DESIGNER</div><span>AI / UX / SYSTEMS</span><p>I work where product thinking, interaction and implementation meet.</p></div><div className="hero-meta"><span>PRODUCT DESIGNER<br />AI / UX / SYSTEMS</span><span>LAGOS, NG<br />GLOBAL / REMOTE</span></div><button className="ask-entry" onClick={() => openAsk()}><b>●</b> ASK ME SOMETHING</button><p className="annotation">because someone still has to make one.</p></section><SelectedWork onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} onAllWork={() => navigate('work')} /><HomeSections submit={submit} /></>}
    {page === 'workCaseStudy' && <NewCaseShell key={`product-${route.slug}`} kind="product" currentSlug={route.slug} onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} title={workProjects.find(project => project.slug === route.slug)?.name ?? 'Case study'} onBack={caseBack('product')}><WorkPreparation project={workProjects.find(project => project.slug === route.slug)} onBack={caseBack('product')} onNext={slug => navigate('workCaseStudy', undefined, slug)} /></NewCaseShell>}
    {page === 'brandingCaseStudy' && <NewCaseShell key={`brand-${route.slug}`} kind="brand" currentSlug={route.slug} onProjectOpen={slug => navigate('brandingCaseStudy', undefined, slug)} title={brandingIndex.find(project => project.slug === route.slug)?.title ?? 'Case study'} onBack={caseBack('branding')}><BrandCase project={brandingIndex.some(project => project.slug === route.slug) ? brandProjects.find(project => project.slug === route.slug) : undefined} onNext={slug => navigate('brandingCaseStudy', undefined, slug)} /></NewCaseShell>}
    {!askOpen && createPortal(<button className="askmalik-float" onClick={() => openAsk()} aria-haspopup="dialog" aria-label="Ask Malik"><Icon name="chat" /><span className="askmalik-float-label">Ask Malik</span></button>, document.body)}
    {askOpen && createPortal(<div className={`ask-vacuum-stage ${askClosing ? 'is-collapsing' : 'is-erupting'}`}><section className={`askpanel ${askClosing ? 'is-vacuuming' : 'is-materializing'}`} role="dialog" aria-modal="true" aria-label="Ask Malik" aria-hidden={askClosing || undefined}>
    <header className="askpanel-head">
      <span className="askpanel-title"><Icon name="chat" />Ask Malik</span>
      {askMessages.length > 0 && <button className="askpanel-new" type="button" onClick={resetAsk}>New conversation</button>}
      <button className="askpanel-close" type="button" onClick={closeAsk} aria-label="Close Ask Malik"><Icon name="close" /></button>
    </header>
    <div className="askpanel-body" ref={askBodyRef}>
      {askMessages.length === 0 && !askInterpreting && <div className="askpanel-welcome">
        <p>Ask anything about Malik, his work, process, experience, or fit for your team.</p>
        <div className="askpanel-suggestions">{ASK_SUGGESTIONS.map(question => <button key={question} type="button" className="askpanel-chip" onClick={() => askQuestion(question)}>{question}<span aria-hidden="true">↗</span></button>)}</div>
      </div>}
      {askMessages.map(message => message.role === 'user' ? <p key={message.id} className="askpanel-msg askpanel-user">{message.text}</p> : <div key={message.id} className="askpanel-msg askpanel-answer">
        {message.text.split('\n').map((line, index) => line.trim() ? <p key={index}>{line}</p> : null)}
        {message.actions && message.actions.length > 0 && <div className="askpanel-actions">{message.actions.map(action => action.href ? <a key={action.label} className="askpanel-action" href={action.href} target="_blank" rel="noreferrer">{action.label.replace(/\s*↗$/, '')}<span aria-hidden="true">↗</span></a> : <button key={action.label} type="button" className="askpanel-action" onClick={() => askAction(action)}>{action.label.replace(/\s*↗$/, '')}<span aria-hidden="true">↗</span></button>)}</div>}
        {message.followUps && message.followUps.length > 0 && <div className="askpanel-followups">{message.followUps.map(question => <button key={question} type="button" className="askpanel-chip" onClick={() => askQuestion(question)}>{question}<span aria-hidden="true">↗</span></button>)}</div>}
      </div>)}
      {askInterpreting && <p className="askpanel-msg askpanel-thinking">M/ thinking…</p>}
    </div>
    <footer className="askpanel-composer">
      <form onSubmit={event => { event.preventDefault(); askQuestion(askInput) }}>
        <label htmlFor="askpanel-input" className="askpanel-sr">Ask Malik…</label>
        <input ref={askInputRef} id="askpanel-input" value={askInput} onChange={event => setAskInput(event.target.value)} placeholder="Ask Malik..." autoComplete="off" />
        <button type="submit" className="askpanel-send" aria-label="Ask" disabled={askInterpreting || !askInput.trim()}><Icon name="send" /></button>
      </form>
    </footer>
  </section></div>, document.body)}
  </main></ShellContext.Provider>
}

function HomeShell({ onProjectOpen, onBrandProjectOpen }: { onProjectOpen: (slug: string) => void; onBrandProjectOpen: (slug: string) => void }) {
  const [mode, setMode] = useState<HomeMode>(() => {
    const hash = window.location.hash.replace(/^#/, '')
    if (hash === 'home') return 'home'
    if (hash === 'projects') return 'product'
    if (hash === 'about') return 'about'
    if (hash === 'toolkit') return 'toolkit'
    const view = new URLSearchParams(window.location.search).get('view')
    return view === 'product' || view === 'branding' || view === 'lab' || view === 'sandbox' || view === 'about' ? view : 'home'
  })
  const [lastProjectMode, setLastProjectMode] = useState<ProjectMode>('product')
  const [activeAboutSection, setActiveAboutSection] = useState('about-overview')
  const [activeLab, setActiveLab] = useState<LabExperiment | null>(() => labExperiments.find(experiment => experiment.slug === new URLSearchParams(window.location.search).get('lab')) ?? null)
  const [activeSandbox, setActiveSandbox] = useState<SandboxExploration | null>(null)
  const sandboxCloseRef = useRef<HTMLButtonElement>(null)
  const sandboxTriggerRef = useRef<HTMLButtonElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Every page and project tab opens at the top, as in the reference.
  const scrollModeDestination = (_next: HomeMode) => scrollDestinationToTop()
  const changeMode = (next: HomeMode) => {
    if (next === mode) {
      scrollModeDestination(next)
      return
    }
    window.history.pushState(null, '', `/#${next === 'product' || next === 'branding' || next === 'lab' || next === 'sandbox' ? 'projects' : next}`)
    if (next !== 'home' && next !== 'about' && next !== 'toolkit') setLastProjectMode(next)
    setMode(next)
    scrollModeDestination(next)
  }
  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash.replace(/^#/, '')
      const next: HomeMode = hash === 'projects' ? lastProjectMode : hash === 'about' ? 'about' : hash === 'toolkit' ? 'toolkit' : 'home'
      setMode(next)
      window.requestAnimationFrame(() => scrollModeDestination(next))
    }
    window.addEventListener('popstate', syncFromLocation)
    return () => window.removeEventListener('popstate', syncFromLocation)
  }, [lastProjectMode])
  useEffect(() => {
    if (!activeLab) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setActiveLab(null) }
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.addEventListener('keydown', close)
    return () => {
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', close)
      const url = new URL(window.location.href)
      if (url.searchParams.has('lab')) { url.searchParams.delete('lab'); window.history.replaceState(window.history.state, '', url) }
    }
  }, [activeLab])
  const closeSandbox = () => {
    setActiveSandbox(null)
    window.requestAnimationFrame(() => sandboxTriggerRef.current?.focus())
  }
  useEffect(() => {
    if (!activeSandbox) return
    sandboxCloseRef.current?.focus()
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSandbox()
      if (event.key === 'Tab') { event.preventDefault(); sandboxCloseRef.current?.focus() }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => { document.documentElement.style.overflow = previousOverflow; document.removeEventListener('keydown', handleKeyDown) }
  }, [activeSandbox])
  useEffect(() => {
    if (calm()) return
    const canvas = canvasRef.current
    if (!canvas) return
    let io: IntersectionObserver | null = null
    const targets = canvas.querySelectorAll<HTMLElement>('.work-tile, .about-mini > *, .project-stack-project')
    targets.forEach(el => { el.classList.add('js-reveal'); el.classList.remove('is-revealed') })
    io = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); io?.unobserve(entry.target) } }), { threshold: 0.18, root: canvas })
    targets.forEach(el => io!.observe(el))
    return () => io?.disconnect()
  }, [mode])
  const isProjects = mode === 'product' || mode === 'branding' || mode === 'lab' || mode === 'sandbox'
  const scrollAboutSection = (id: string) => {
    const target = document.getElementById(id)
    const canvas = canvasRef.current
    if (!target || !canvas) return
    setActiveAboutSection(id)
    const top = canvas.scrollTop + target.getBoundingClientRect().top - canvas.getBoundingClientRect().top - 24
    canvas.scrollTo({ top: Math.max(0, top), behavior: calm() ? 'auto' : 'smooth' })
  }
  const aboutSections = ABOUT_SECTIONS
  useEffect(() => {
    const canvas = canvasRef.current
    if (mode !== 'about' || !canvas) return
    const update = () => {
      const threshold = canvas.getBoundingClientRect().top + 150
      let current = aboutSections[0].id
      aboutSections.forEach(section => {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= threshold) current = section.id
      })
      if (canvas.scrollTop + canvas.clientHeight >= canvas.scrollHeight - 4) current = aboutSections[aboutSections.length - 1].id
      setActiveAboutSection(current)
    }
    update()
    canvas.addEventListener('scroll', update, { passive: true })
    return () => canvas.removeEventListener('scroll', update)
  }, [mode])
  const directoryProjects = workProjects.map(project => ({ slug: project.slug, title: displayProjectTitle(project.name), cover: project.cover, logo: productLogos[project.slug] }))
  const navActive: NavKey = mode === 'about' ? 'about' : mode === 'toolkit' ? 'toolkit' : mode === 'home' ? 'home' : 'projects'
  const shellTitle = mode === 'home' ? 'Home' : isProjects ? 'Projects' : mode === 'toolkit' ? 'Toolkit' : 'About'
  const shellPanel = mode === 'about'
    ? <SectionDirectoryRail sections={aboutSections} activeSection={activeAboutSection} onSectionOpen={scrollAboutSection} />
    : <ProjectDirectoryRail projects={directoryProjects} onOpen={onProjectOpen} />
  return <AppShell active={navActive} title={shellTitle} panel={shellPanel} scrollRef={canvasRef} contentClassName={`home-shell home-mode-${mode}`} onNavigate={key => changeMode(key === 'projects' ? lastProjectMode : key)}>
    <div className="home-canvas">
      {mode === 'home' ? <HomePage key="home" />
       : isProjects ? <ProjectsPage
        mode={mode as ProjectsPageMode}
        onModeChange={changeMode}
        onProductOpen={onProjectOpen}
        onBrandOpen={onBrandProjectOpen}
        onLabOpen={experiment => {
          setActiveLab(experiment)
        }}
        onSandboxOpen={(item, trigger) => { sandboxTriggerRef.current = trigger; setActiveSandbox(item) }}
      /> : mode === 'toolkit' ? <ToolkitPage key="toolkit" />
      : <AboutPage key="about" experienceRecords={experienceRecords} />}
    </div>
    {activeLab && createPortal(<div className="lab-overlay" role="dialog" aria-modal="true" aria-labelledby="lab-overlay-title" onMouseDown={event => { if (event.target === event.currentTarget) setActiveLab(null) }}>
      <div className={`lab-overlay-panel is-${activeLab.previewMode ?? 'mobile'}`}>
        <header className="lab-overlay-head">
          <div className="lab-overlay-heading">
            <h2 id="lab-overlay-title">{displayTitle(activeLab.title)}</h2>
            <p>{sentenceCase(activeLab.category.replace(/\s*\/\s*/g, ' · '))}</p>
          </div>
          <div className="lab-overlay-actions">
            {activeLab.liveUrl && <a className="lab-overlay-open" href={activeLab.liveUrl} target="_blank" rel="noreferrer">Open in new tab<Icon name="arrowUpRight" /></a>}
            <button type="button" className="lab-overlay-close" autoFocus onClick={() => setActiveLab(null)} aria-label={`Close ${displayTitle(activeLab.title)}`}><Icon name="close" /></button>
          </div>
        </header>
        <div className="lab-overlay-frame">{activeLab.liveUrl
          ? <iframe src={activeLab.liveUrl} title={`${displayTitle(activeLab.title)}, live experiment`} allow="geolocation; fullscreen; autoplay" />
          : <img src={activeLab.media ?? activeLab.cover ?? ''} alt={displayTitle(activeLab.title)} />}</div>
      </div>
    </div>, document.body)}
    {activeSandbox && createPortal(<div className="sandbox-lightbox" role="dialog" aria-modal="true" aria-labelledby="sandbox-lightbox-title" onMouseDown={event => { if (event.target === event.currentTarget) closeSandbox() }}>
      <div className="sandbox-lightbox-content">
        <div className="sandbox-lightbox-head"><h2 id="sandbox-lightbox-title">{activeSandbox.title}</h2><button ref={sandboxCloseRef} type="button" onClick={closeSandbox} aria-label={`Close ${activeSandbox.title} image`}>Close <span aria-hidden="true">×</span></button></div>
        <img src={activeSandbox.image} alt={`${activeSandbox.title} design exploration`} />
      </div>
    </div>, document.body)}
  </AppShell>
}

const displayProjectTitle = (title: string) => title.toLocaleLowerCase().replace(/(^|[\s/-])\p{L}/gu, letter => letter.toLocaleUpperCase())

function SelectedWork({ onProjectOpen, onAllWork }: { onProjectOpen: (slug: string) => void; onAllWork: () => void }) { const selected = workProjects.filter(project => project.featured); return <section className="selected-work" id="selected-work"><div className="section-label">M/ SELECTED WORK <span>{String(selected.length).padStart(2, '0')} PROJECTS</span></div><h2>SELECTED<br />WORK.</h2><div className="selected-work-list">{selected.map(project => <article key={project.slug} className={project.hasCaseStudy ? 'is-ready' : ''}><div className="selected-media" aria-hidden="true"><span>M/ MEDIA {project.index}</span><small>PROJECT CAPTURE<br />PENDING</small></div><div className="selected-project-meta"><span>{project.index} /</span>{project.category && <small>{project.category}</small>}</div><h3>{project.name}</h3>{project.summary && <p>{project.summary}</p>}{project.hasCaseStudy ? <button onClick={() => onProjectOpen(project.slug)}>VIEW CASE <span>↗</span></button> : <span className="case-pending">CASE IN PREPARATION</span>}</article>)}</div><button className="all-work-link" onClick={onAllWork}><span>M/ WORK INDEX<br />ALL PROJECTS</span>VIEW ALL WORK <b>↗</b></button></section> }

function HomeSections({ submit }: { submit: (question: string) => void }) { return <><section className="thinking section" id="thinking"><div className="section-label">M/ THINKING <span>02</span></div><h2>Systems need<br /><em>human</em> judgement.</h2><div className="connect-labels"><span>INTELLIGENCE</span><span>CONTEXT</span><span>UNCERTAINTY</span><span>TRUST</span><span>HUMAN JUDGEMENT</span></div><div className="principles">{principles.map(([number, title, copy, key]) => <article id={`principle-${key}`} key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section className="capabilities section" id="capabilities"><div className="section-label">M/ CONNECT <span>03</span></div><h2>Thinking in<br />relationships.</h2><div className="divide-response"><div><strong>DESIGN</strong><span>PRODUCT THINKING</span><span>UX</span><span>INTERACTION</span><span>VISUAL SYSTEMS</span><span>DESIGN SYSTEMS</span></div><b>/</b><div><strong>CODE</strong><span>HTML</span><span>CSS</span></div><p>PROTOTYPING<br /><b>DESIGN → BUILD</b><em>I use HTML and CSS to get closer to the thing people actually experience.</em></p></div><div className="workflow-response"><strong>AI WORKFLOW</strong><div><span>THINK</span><b>CHATGPT / OPENAI / CLAUDE</b></div><i>↓</i><div><span>DESIGN</span><b>FIGMA / FIGMA MAKE</b></div><i>↓</i><div><span>PROTOTYPE</span><b>LOVABLE</b></div><i>↓</i><div><span>BUILD / ITERATE</span><b>CLAUDE / OPENCODE</b></div><p>AI PRODUCT DESIGN</p><em>I use AI across the process, not as a substitute for the process.</em></div><div className="map"><div id="capability-product">AI PRODUCT DESIGN</div><span>│</span><div>├── PRODUCT THINKING</div><div id="capability-interaction">├── INTERACTION DESIGN</div><div id="capability-prototyping">├── PROTOTYPING</div><div>├── TRUST &amp; SAFETY</div><div id="capability-systems">├── SYSTEMS THINKING</div><button id="capability-ai-workflow" className="workflow-node" onClick={() => submit('What AI tools does Malik use?')}>└── AI WORKFLOW</button></div></section><section className="experience section" id="experience"><div className="section-label">M/ EVOLUTION <span>04</span></div><h2>Learning in<br /><em>public.</em></h2><div className="timeline">{stages.map(([year, role, addition, direction], index) => <div className={direction ? `is-${direction}` : ``} id={`stage-${year}-${index}`} key={`${year}-${role}`}><span>{year}</span><b>{role}</b><small>{addition}</small><i>{direction === `current` ? `→` : `+`}</i></div>)}</div><p className="sequence-note">The tools changed. The problem stayed the same: making complicated things easier to understand and use.</p><p className="experience-note">THE TOOLS CHANGED. THE PRACTICE EXPANDED.<br /><br />THE PROBLEM STAYED THE SAME:<br /><br />MAKING COMPLEX THINGS EASIER TO UNDERSTAND AND USE.</p></section><Contact /></> }

function WorkPreparation({ project, onBack, onNext }: { project?: WorkProject; onBack: () => void; onNext: (slug: string) => void }) {
  if (project?.slug === 'finlancer-app') return <FinlancerAppProductCase onNext={onNext} />
  if (project?.slug === 'roomwise') return <RoomwiseProductCase onNext={onNext} />
  if (project?.slug === 'anansi-gallery') return <AnansiProductCase onNext={onNext} />
  if (project?.slug === 'prima') return <PrimaProductCase onNext={onNext} />
  if (project?.slug === 'nomi') return <NomiProductCase onNext={onNext} />
  if (project?.slug === 'hanya') return <HanyaProductCase onNext={onNext} />
  if (project?.slug === 'yousewire') return <YousewireProductCase onNext={onNext} />
  return <section className="work-preparation" id="top"><div className="section-label">M/ WORK <span>CASE STUDY</span></div><h1>{project?.name ?? 'PROJECT'}<br /><em>IN PREPARATION.</em></h1><p>This case study is being prepared.</p><button onClick={onBack}>← BACK TO WORK</button></section>
}

function Contact() { return <section className="contact section" id="contact"><div className="section-label">M/ CONTACT <span>05</span></div><h2>HAVE A<br />COMPLICATED<br />PROBLEM?</h2><em>Good.</em><a className="talk" href={`mailto:${contact.email}`} aria-label={`Email Malik at ${contact.email}`}>LET'S TALK <span>↗</span></a><div className="contact-links"><a href={`mailto:${contact.email}`} aria-label={`Email Malik at ${contact.email}`}><Icon name="mail" /> EMAIL</a><SocialLinks /></div><div className="contact-meta"><span>{contact.email}</span><span>LAGOS, NG</span><span>GLOBAL / REMOTE</span><span>AVAILABLE FOR SELECTED COLLABORATIONS</span></div></section> }
createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Analytics />
  </>,
)

