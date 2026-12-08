import { Icon } from './components/Icon'
import { SocialLinks } from './components/SocialLinks'
import { AboutEditorial } from './components/AboutEditorial'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createPortal } from 'react-dom'
import { Analytics } from '@vercel/analytics/react'
import { labExperiments, type LabExperiment } from './data/lab'
import { workProjects, type WorkProject } from './data/work'
import { productCaseMeta } from './data/productCases'
import { brandProjects, brandingIndex } from './data/branding'
import { contact } from './data/contact'
import { sandboxExplorations, type SandboxExploration } from './data/sandbox'
import { portfolioPolaroids } from './data/polaroids'
import { CaseMedia, CaseMediaPair } from './components/work/CaseMedia'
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
import { ProjectStackMedia } from './components/ProjectStackMedia'
import { ToolCarousel } from './components/ToolCarousel'
import { ProjectDirectoryRail, SectionDirectoryRail } from './components/ContextualRail'
import { siClaude } from 'simple-icons'
import './styles.css'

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
  WORK: ['What is Prima?', 'What is SIDE B?', 'How does Malik think about AI?'],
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
  BRANDING: ['What branding projects are in the portfolio?', 'What is SIDE B?', 'How did Malik get into product design?'],
  BRANDING_WORK: ['What is SIDE B?', 'What branding does Malik do?', 'Tell me about The Kim Couture.'],
  SIDE_B: ['What branding does Malik do?', 'What branding projects are in the portfolio?', 'Tell me about The Kim Couture.'],
  KIM_COUTURE: ['What is SIDE B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  FINLANCER: ['What is SIDE B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  NOMI_BRAND: ['What is SIDE B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?'],
  BELSQUARED_BRAND: ['What is SIDE B?', 'What branding projects are in the portfolio?', 'What branding does Malik do?']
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
  RECENT_WORK: { text: "Recent work includes Roomwise, Nomi, the Finlancer mobile app, Prima, Yousewire, Anansi Gallery, Hanya, and the Nomi website.\n\nThe portfolio also includes identity and campaign work for Finlancer, Belsquared, The Kim Couture, SIDE B, and Nomi.", actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: ["Show me Malik's best work", 'Show me AI product work', 'Show me fintech work'] },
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
  PHILOSOPHY: { text: "DESIGN UNCERTAINTY.\nIntelligent products do not always have definitive answers. Design what happens when confidence is low.\n\nHUMANS STILL DECIDE.\nAI can assist judgement. It should not quietly replace it.", followUps: askFollowUps.PHILOSOPHY },
  WORKFLOW: { text: "THINK : CHATGPT / OPENAI / CLAUDE\nDESIGN : FIGMA / FIGMA MAKE\nPROTOTYPE : LOVABLE\nBUILD / ITERATE : CLAUDE / OPENCODE\n\nI use AI across the process, not as a substitute for the process.", followUps: askFollowUps.WORKFLOW },
  CAPABILITIES: { text: "PRODUCT : product thinking, UX, interaction, prototyping, visual systems, and design systems\nBRAND : identity, visual language, art direction, packaging, campaigns, print, and digital applications\nBUILD : HTML and CSS\n\nI move between meaning, behaviour, and implementation so the idea stays coherent from the first concept to the final experience.", followUps: askFollowUps.CAPABILITIES },
  APPROACH: { text: "MAKE INTELLIGENCE LEGIBLE.\nPeople should understand what a system knows, what it does not, and why it is responding.\n\nCONTEXT BEFORE AUTOMATION.\nAutomating the wrong interpretation only makes the wrong outcome faster.", followUps: askFollowUps.APPROACH },
  'WORKING SYSTEM': { text: "PROTOTYPE THE SYSTEM, NOT ONLY THE SCREEN.\nInteraction reveals assumptions static layouts hide.\n\nEARN TRUST BEFORE ASKING FOR ACTION.\nExplain enough for people to make informed decisions.", followUps: askFollowUps['WORKING SYSTEM'] },
  PRINCIPLES: { text: "TRUST & EXPLAINABILITY : making enough of a system visible for people to make informed decisions.\nSYSTEMS THINKING : looking for relationships, constraints and the effects that exist beyond one screen.\nHUMAN-CENTERED AI : exploring intelligence that supports judgement rather than quietly replacing it.", followUps: askFollowUps.PRINCIPLES },
  BACKGROUND: { text: "I didn't really leave visual design behind. I kept adding new questions to it.\n\nVisual / Brand design → Product design → Product systems → Design leadership → Design + build → AI product design", followUps: askFollowUps.BACKGROUND },
  EXPERIENCE: { text: 'OCT 2025–PRESENT · PRODUCT DESIGN LEAD · EMERJ LLC\nUX strategy and end-to-end design across a multi-product SaaS portfolio serving 4,000+ users.\n\nJUL 2024–PRESENT · DESIGN MENTOR + TEAM LEAD · HNG TECH\nStructured critique, sprint leadership, and mentorship for more than 1,000 design interns shipping products to thousands of users.\n\nDEC 2023–NOV 2025 · PRODUCT DESIGNER & VISUAL/BRAND DESIGNER · PYTHON NIGERIA\nPyCon Nigeria 2024 and 2025 experiences supporting 1,000+ visitors per event.\n\nFEB 2023–FEB 2025 · FOUNDING PRODUCT DESIGNER · BELSQUARED INC.\nCommerce redesign and brand system serving 1,000+ customers.', actions: [{ label: 'Read the full story ↗', page: 'about' }, { label: 'View résumé ↗', href: contact.resume }], followUps: askFollowUps.EXPERIENCE },
  WORK: { text: `PRODUCT WORK\n${workProjects.map(project => `${project.name} : ${project.summary ?? project.category ?? project.status}`).join('\n')}\n\nBRANDING WORK\n${brandingIndex.map(project => `${project.title} : ${project.descriptor}`).join('\n')}`, actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }, { label: 'View branding work ↗', page: 'home', view: 'branding' }], followUps: askFollowUps.WORK },
  LAB: { text: 'The Lab is a collection of small experiments I use to explore how AI changes the way we design, build and interact with software.\n\nExperiments are currently in progress : new things will appear here as they are built.', actions: [{ label: 'Open the Lab ↗', page: 'lab' }], followUps: askFollowUps.LAB },
  SANDBOX: { text: `The Sandbox holds ${sandboxExplorations.length} aesthetic design explorations, including interface concepts, visual studies, and graphic compositions. They are presented as individual images without case studies.`, actions: [{ label: 'Open the Sandbox ↗', page: 'home', view: 'sandbox' }], followUps: askFollowUps.SANDBOX },
  CONTACT: { text: "Yes, I'm available for selected product design, brand identity, design leadership, and multidisciplinary projects.\n\nYou can email me at heymalik05@gmail.com or connect with me on LinkedIn. You can also open my résumé from the portfolio sidebar.", actions: [{ label: 'Email Malik ↗', href: 'mailto:heymalik05@gmail.com' }, { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/temitayo-l-74984b16a/' }, { label: 'View résumé ↗', href: contact.resume }], followUps: ['What role would suit Malik best?', "What are Malik's strengths?", "Show me Malik's best work"] },
  EVOLUTION: { text: '2018–PRESENT · INDEPENDENT BRAND DESIGNER\n2022 · INDEPENDENT DESIGN CONSULTANT\n2023 · FOUNDING PRODUCT DESIGNER & VISUAL/BRAND DESIGNER · BELSQUARED\n2023 · PRODUCT DESIGNER & VISUAL/BRAND DESIGNER · PYTHON NIGERIA\nJUL 2024–PRESENT · DESIGN MENTOR + TEAM LEAD · HNG TECH\nOCT 2025–PRESENT · PRODUCT DESIGN LEAD · EMERJ LLC\n2026 · AI PRODUCT DESIGN : intelligent products + systems', followUps: askFollowUps.EVOLUTION },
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
  BRANDING_WORK: { text: `The published branding portfolio includes ${brandingIndex.map(project => project.title).join(', ')}. Each project opens into an image-led case study. Finlancer presents a complete numbered gallery, with its poster wall as the project thumbnail.`, actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }, { label: 'Open Finlancer case study ↗', page: 'brandingCaseStudy', slug: 'finlancer' }], followUps: askFollowUps.BRANDING_WORK },
  SIDE_B: { text: 'SIDE B is a 2026 sock-label identity built around the idea “Old stuff. New socks.” Malik designed the brand identity, packaging, and art direction.\n\nThe system treats an ordinary object as a cultural artefact and carries one voice through the logo, colour, type, illustration, photography, product, packaging, campaign, social content, and digital store experience.', actions: [{ label: 'Open SIDE B case study ↗', page: 'brandingCaseStudy', slug: 'side-b' }], followUps: askFollowUps.SIDE_B },
  KIM_COUTURE: { text: 'The Kim Couture is a 2022 fashion brand-identity project shaped through elegance, confidence, and a clear visual point of view. The published case study follows the system through identity, typography, campaign imagery, labels, packaging, social content, and lookbook applications.', actions: [{ label: 'Open The Kim Couture case study ↗', page: 'brandingCaseStudy', slug: 'the-kim-couture' }], followUps: askFollowUps.KIM_COUTURE },
  FINLANCER: { text: 'Finlancer is a 2025 brand and visual-identity project for a financial product built around independent work. The case study presents the identity in numbered order, from its hero, statement, symbol, typography and colours through product applications, posters, merchandise and the closing image. The poster wall is the project thumbnail.', actions: [{ label: 'Open Finlancer case study ↗', page: 'brandingCaseStudy', slug: 'finlancer' }], followUps: askFollowUps.FINLANCER },
  NOMI_BRAND: { text: 'Nomi is represented through a published 2022 brand and visual-identity case study. The system combines a warm character, rounded forms, colour, illustration, and approachable typography across the learning product and its communication.', actions: [{ label: 'Open Nomi brand case ↗', page: 'brandingCaseStudy', slug: 'nomi' }, { label: 'Open Nomi product case ↗', page: 'workCaseStudy', slug: 'nomi' }], followUps: askFollowUps.NOMI_BRAND },
  BELSQUARED_BRAND: { text: 'Belsquared is a 2023 brand identity and packaging project built around authentic African snacking and the idea “A little crunch. A lot of happy.”\n\nThe published case study covers the identity, typography, colour system, three-flavour packaging family, lifestyle imagery, social stories, outdoor campaign, shipping touchpoints, and animated product presentation.', actions: [{ label: 'Open Belsquared case study ↗', page: 'brandingCaseStudy', slug: 'belsquared' }], followUps: askFollowUps.BELSQUARED_BRAND }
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
    ? `\n\nROLE : ${meta.role}\nPLATFORM : ${meta.platform}\nPROJECT TYPE : ${meta.projectType}\nSCOPE : ${meta.scope}`
    : ''
  return {
    text: `${project.name}\n${project.summary ?? meta?.intro ?? project.category ?? 'Product design project.'}\n\nSTATUS : ${project.status}${details}`,
    actions: [{ label: `Open ${project.name} case study ↗`, page: 'workCaseStudy', slug: project.slug }],
    followUps: ['What product work has Malik done?', "What's in the Lab?", 'What does Malik do?']
  }
}

const labAskAnswer = (experiment: LabExperiment): AskAnswer => ({
  text: `${experiment.title}\n${experiment.summary}\n\n${experiment.experiment}\n\nTOOLS : ${[...experiment.tools, ...(experiment.badges ?? []), experiment.aiTool].filter(Boolean).join(' · ')}\nSTATUS : ${experiment.status}`,
  actions: [
    { label: 'View in the Lab ↗', page: 'home', view: 'lab' },
    ...(experiment.liveUrl ? [{ label: `Open ${experiment.title} ↗`, href: experiment.liveUrl } as AskAction] : [])
  ],
  followUps: ["What's in the Lab?", 'What product work has Malik done?', 'How does Malik use AI?']
})

const brandingAskAnswer = (project: typeof brandingIndex[number]): AskAnswer => {
  const full = brandProjects.find(item => item.slug === project.slug)
  return {
    text: `${project.title}\n${full?.intro ?? `${project.descriptor}. This project is part of Malik’s branding portfolio.`}\n\nDISCIPLINE : ${project.descriptor}\nSTATUS : ${project.caseStudy === 'live' ? 'Published case study' : 'Case study in preparation'}`,
    actions: project.caseStudy === 'live'
      ? [{ label: `Open ${project.title} case study ↗`, page: 'brandingCaseStudy', slug: project.slug }]
      : [{ label: 'View branding work ↗', page: 'home', view: 'branding' }],
    followUps: ['What branding projects are in the portfolio?', 'What branding does Malik do?', 'What product work has Malik done?']
  }
}

const workIndexAskAnswer = (): AskAnswer => ({
  text: `PRODUCT WORK\n${workProjects.map(project => `${project.name} : ${project.summary ?? project.category ?? project.status}`).join('\n')}`,
  actions: [{ label: 'View product work ↗', page: 'home', view: 'product' }],
  followUps: workProjects.slice(0, 3).map(project => `What is ${project.name}?`)
})

const labIndexAskAnswer = (): AskAnswer => ({
  text: `The Lab is where Malik publishes focused experiments built to answer specific product and interaction questions.\n\n${labExperiments.map(experiment => `${experiment.title} : ${experiment.summary}`).join('\n\n')}`,
  actions: [{ label: 'Open the Lab ↗', page: 'home', view: 'lab' }],
  followUps: labExperiments.slice(0, 3).map(experiment => `What is ${experiment.title}?`)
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
    text: `BRANDING WORK\n${brandingIndex.map(item => `${item.title} : ${item.descriptor}`).join('\n')}`,
    actions: [{ label: 'View branding work ↗', page: 'home', view: 'branding' }],
    followUps: brandingIndex.slice(0, 3).map(item => `Tell me about ${item.title}.`)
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
  if (segments[0] === 'lab' && segments[1] && labExperiments.some(experiment => experiment.slug === segments[1])) return { page: 'labExperiment' as Page, slug: segments[1] }
  if (segments.length) {
    const view: HomeMode = segments[0] === 'branding' ? 'branding' : segments[0] === 'lab' ? 'lab' : segments[0] === 'sandbox' ? 'sandbox' : 'product'
    window.history.replaceState(null, '', `/?view=${view}`)
  }
  return { page: 'home' as Page }
}

const breadcrumbMark = <>M<span className="case-chrome-slash" aria-hidden="true">/</span></>

const scrollDestinationToTop = () => {
  const reset = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    document.querySelectorAll<HTMLElement>('.home-canvas,.new-case-body').forEach(element => element.scrollTo({ top: 0, left: 0, behavior: 'auto' }))
  }
  reset()
  window.requestAnimationFrame(() => {
    reset()
    window.requestAnimationFrame(reset)
  })
}

type EntryPhase = 'loading' | 'showing' | 'exiting' | 'done'
type PortfolioTheme = 'light' | 'dark'
const initialTheme: PortfolioTheme = (() => {
  try {
    const saved = localStorage.getItem('m:portfolio-theme-choice')
    if (saved === 'dark' || saved === 'light') return saved
  } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
})()
document.documentElement.dataset.theme = initialTheme

function PortfolioEntry({ phase }: { phase: Exclude<EntryPhase, 'done'> }) {
  return <div className={`portfolio-entry portfolio-entry-${phase}`} aria-hidden="true">
    <div className="portfolio-entry-curtain portfolio-entry-curtain-left" />
    <div className="portfolio-entry-curtain portfolio-entry-curtain-right" />
    {phase !== 'loading' && <><div className="portfolio-entry-polaroids">
      {portfolioPolaroids.map(photo => <div className="entry-polaroid" key={photo.src}>
        <span className="entry-polaroid-photo"><img src={photo.src} alt="" style={{ objectPosition: photo.position }} loading="eager" decoding="sync" fetchPriority="high" /></span>
      </div>)}
    </div>
    <div className="portfolio-entry-title">
      <div className="entry-type-cycle" aria-label="Hey Malik">
        <span>Hey Malik</span><span>Hey Malik</span><span>Hey Malik</span><span>Hey Malik</span><span>Hey Malik</span>
      </div>
      <p>Product &amp; Brand Designer</p>
    </div></>}
    <span className="portfolio-entry-seam" />
  </div>
}

function App() {
  const [route, setRoute] = useState(routeFromPath)
  const [theme, setTheme] = useState<PortfolioTheme>(initialTheme)
  const [clickMuted, setClickMuted] = useState(() => localStorage.getItem('m:click-muted') === 'true')
  const clickAudioContext = useRef<AudioContext | null>(null)
  const page = route.page
  const [entryPhase, setEntryPhase] = useState<EntryPhase>(() => {
    if (route.page !== 'home' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    if (new URLSearchParams(window.location.search).get('intro') === '1') return 'loading'
    try { return sessionStorage.getItem('m:portfolio-entry-seen') === 'true' ? 'done' : 'loading' } catch { return 'loading' }
  })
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
  const toggleTheme = () => setTheme(current => {
    const next = current === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('m:portfolio-theme-choice', next) } catch { /* storage unavailable */ }
    return next
  })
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
  useEffect(() => {
    if (entryPhase !== 'loading') return
    let cancelled = false
    const preload = ({ src }: (typeof portfolioPolaroids)[number]) => new Promise<void>(resolve => {
      const image = new Image()
      let settled = false
      const finish = () => {
        if (settled) return
        settled = true
        if (typeof image.decode === 'function') image.decode().catch(() => undefined).finally(resolve)
        else resolve()
      }
      image.onload = finish
      image.onerror = finish
      image.src = src
      if (image.complete) finish()
    })
    Promise.all(portfolioPolaroids.map(preload)).then(() => { if (!cancelled) setEntryPhase('showing') })
    return () => { cancelled = true }
  }, [entryPhase])
  useEffect(() => {
    if (entryPhase !== 'showing') return
    const splitTimer = window.setTimeout(() => setEntryPhase('exiting'), 2650)
    const finishTimer = window.setTimeout(() => {
      setEntryPhase('done')
      try { sessionStorage.setItem('m:portfolio-entry-seen', 'true') } catch { /* storage unavailable */ }
    }, 3550)
    return () => { window.clearTimeout(splitTimer); window.clearTimeout(finishTimer) }
  }, [entryPhase])
  const handleIntelligentMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion() || event.pointerType !== 'mouse') return
    const speed = Math.min(1, (Math.abs(event.movementX) + Math.abs(event.movementY)) / 26)
    event.currentTarget.style.setProperty('--tilt', `${(event.clientX % 15 - 7) * speed * .16}deg`); event.currentTarget.style.setProperty('--stretch', `${1 + speed * .035}`)
  }
  const caseBack = (view: HomeMode) => () => navigate('home', undefined, undefined, view)
  return <main className={`${page !== 'home' ? `page-${page}` : ''}${page === 'home' && entryPhase !== 'done' ? ` portfolio-entry-${entryPhase}-main` : ''}`}>
    {page === 'home' && entryPhase !== 'done' && <PortfolioEntry phase={entryPhase} />}
    {page === 'home' && <HomeShell key={new URLSearchParams(window.location.search).get('view') ?? 'product'} theme={theme} onToggleTheme={toggleTheme} clickMuted={clickMuted} onToggleClickSound={toggleClickSound} onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} onBrandProjectOpen={slug => navigate('brandingCaseStudy', undefined, slug)} />}{false && <><section className="hero" id="hero"><div className="hero-title" aria-label="I design intelligent products for human decisions"><span>I DESIGN</span><span className="intelligent" onPointerMove={handleIntelligentMove}>INTELLIGENT</span><span>PRODUCTS</span><span>FOR HUMAN <em>decisions.</em></span></div><div className="role-response"><div>PRODUCT DESIGNER</div><span>AI / UX / SYSTEMS</span><p>I work where product thinking, interaction and implementation meet.</p></div><div className="hero-meta"><span>PRODUCT DESIGNER<br />AI / UX / SYSTEMS</span><span>LAGOS, NG<br />GLOBAL / REMOTE</span></div><button className="ask-entry" onClick={() => openAsk()}><b>●</b> ASK ME SOMETHING</button><p className="annotation">because someone still has to make one.</p></section><SelectedWork onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} onAllWork={() => navigate('work')} /><HomeSections submit={submit} /></>}
    {page === 'workCaseStudy' && <NewCaseShell key={`product-${route.slug}`} kind="product" currentSlug={route.slug} onProjectOpen={slug => navigate('workCaseStudy', undefined, slug)} crumbs={[{ label: breadcrumbMark, onClick: caseBack('product'), mark: true }, { label: 'PRODUCT DESIGN', onClick: caseBack('product') }, { label: workProjects.find(project => project.slug === route.slug)?.name ?? 'CASE STUDY', current: true }]} onBack={caseBack('product')} onAsk={() => openAsk()}><WorkPreparation project={workProjects.find(project => project.slug === route.slug)} onBack={caseBack('product')} onNext={slug => navigate('workCaseStudy', undefined, slug)} /></NewCaseShell>}
    {page === 'brandingCaseStudy' && <NewCaseShell key={`brand-${route.slug}`} kind="brand" currentSlug={route.slug} onProjectOpen={slug => navigate('brandingCaseStudy', undefined, slug)} crumbs={[{ label: breadcrumbMark, onClick: caseBack('branding'), mark: true }, { label: 'BRANDING', onClick: caseBack('branding') }, { label: brandingIndex.find(project => project.slug === route.slug)?.title ?? 'CASE STUDY', current: true }]} onBack={caseBack('branding')} onAsk={() => openAsk()}><BrandCase project={brandingIndex.some(project => project.slug === route.slug) ? brandProjects.find(project => project.slug === route.slug) : undefined} onNext={slug => navigate('brandingCaseStudy', undefined, slug)} /></NewCaseShell>}
    {page === 'labExperiment' && <NewCaseShell key={`lab-${route.slug}`} kind="lab" currentSlug={route.slug} onProjectOpen={slug => navigate('labExperiment', undefined, slug)} crumbs={[{ label: breadcrumbMark, onClick: caseBack('lab'), mark: true }, { label: 'LAB', onClick: caseBack('lab') }, { label: labExperiments.find(experiment => experiment.slug === route.slug)?.title ?? 'EXPERIMENT', current: true }]} onBack={caseBack('lab')} onAsk={() => openAsk()}><LabExperimentPage experiment={labExperiments.find(experiment => experiment.slug === route.slug)} onBack={caseBack('lab')} /></NewCaseShell>}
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
        {message.actions && message.actions.length > 0 && <div className="askpanel-actions">{message.actions.map(action => action.href ? <a key={action.label} className="askpanel-action" href={action.href} target="_blank" rel="noreferrer">{action.label}<span aria-hidden="true">↗</span></a> : <button key={action.label} type="button" className="askpanel-action" onClick={() => askAction(action)}>{action.label}<span aria-hidden="true">↗</span></button>)}</div>}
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
  </main>
}

function HomeShell({ theme, onToggleTheme, clickMuted, onToggleClickSound, onProjectOpen, onBrandProjectOpen }: { theme: PortfolioTheme; onToggleTheme: () => void; clickMuted: boolean; onToggleClickSound: () => void; onProjectOpen: (slug: string) => void; onBrandProjectOpen: (slug: string) => void }) {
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
  const [railCollapsed, setRailCollapsed] = useState(() => localStorage.getItem('m:rail-collapsed') === 'true')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [activeAboutSection, setActiveAboutSection] = useState('about-overview')
  const [activeLab, setActiveLab] = useState<LabExperiment | null>(null)
  const [activeSandbox, setActiveSandbox] = useState<SandboxExploration | null>(null)
  const [ropePullCount, setRopePullCount] = useState(0)
  const sandboxCloseRef = useRef<HTMLButtonElement>(null)
  const sandboxTriggerRef = useRef<HTMLButtonElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const scrollModeDestination = (next: HomeMode) => {
    if (next === 'home' || next === 'about' || next === 'toolkit') {
      scrollDestinationToTop()
      return
    }
    const anchor = `${next}-anchor`
    const placeAtProjects = () => {
      const target = document.getElementById(anchor)
      const canvas = canvasRef.current
      if (!target || !canvas) return
      if (window.matchMedia('(min-width: 901px)').matches) {
        const top = canvas.scrollTop + target.getBoundingClientRect().top - canvas.getBoundingClientRect().top - 88
        canvas.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'auto' })
      } else {
        const top = window.scrollY + target.getBoundingClientRect().top - 76
        window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'auto' })
      }
    }
    window.requestAnimationFrame(() => window.requestAnimationFrame(placeAtProjects))
  }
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
  const foldToProject = (open: () => void) => open()
  const foldWithinPortfolio = (open: () => void) => open()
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
  const moveTab = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const order = ['product', 'branding', 'lab', 'sandbox'] as const
    const at = mode === 'home' || mode === 'about' ? 0 : order.indexOf(mode)
    const next = event.key === 'ArrowRight' ? (at + 1) % order.length : (at - 1 + order.length) % order.length
    changeMode(order[next])
  }
  const productLine: Record<string, string> = { prima: 'AI · Fintech', nomi: 'AI · Education', hanya: 'Healthcare · AI', yousewire: 'Fintech', 'anansi-gallery': 'Immersive Web · Art', roomwise: 'Proptech · Mobile', 'finlancer-app': 'Fintech · Mobile' }
  const modeIntro: Record<HomeMode, { eyebrow: string; line: string; accent: string; note: string }> = {
    home: { eyebrow: 'TEMITAYO LAWAL MALIK', line: 'Designing useful systems', accent: 'for complicated realities.', note: 'AI products, digital experiences and visual identities' },
    product: { eyebrow: 'PRODUCT DESIGN', line: 'Products for', accent: 'complicated realities.', note: 'systems, behaviour + useful intelligence' },
    branding: { eyebrow: 'BRAND DESIGN', line: 'Ideas made', accent: 'impossible to miss.', note: 'identity, packaging + visual worlds' },
    lab: { eyebrow: 'MALIK’S LAB', line: 'Small builds.', accent: 'Big questions.', note: 'experiments made to learn in public' },
    sandbox: { eyebrow: 'DESIGN EXPLORATIONS', line: 'Good ideas need', accent: 'room to play.', note: 'visual studies without a brief' },
    about: { eyebrow: 'ABOUT MALIK', line: 'Designing technology', accent: 'with more humanity.', note: 'product, brand + the space between' }
    ,toolkit: { eyebrow: 'TOOLKIT', line: 'Methods, tools', accent: 'and working systems.', note: 'the practical layer behind the work' }
  }
  const intro = modeIntro[mode]
  const isProjects = mode === 'product' || mode === 'branding' || mode === 'lab' || mode === 'sandbox'
  const toggleRail = () => setRailCollapsed(previous => {
    const next = !previous
    localStorage.setItem('m:rail-collapsed', String(next))
    return next
  })
  const scrollAboutSection = (id: string) => {
    const target = document.getElementById(id)
    const canvas = canvasRef.current
    if (!target || !canvas) return
    setActiveAboutSection(id)
    const top = canvas.scrollTop + target.getBoundingClientRect().top - canvas.getBoundingClientRect().top - 72
    canvas.scrollTo({ top: Math.max(0, top), behavior: calm() ? 'auto' : 'smooth' })
  }
  const aboutSections = [
    { id: 'about-overview', label: 'About me' },
    { id: 'about-background', label: 'Background' },
    { id: 'about-experience', label: 'Experience' },
    { id: 'about-leadership', label: 'Leadership & impact' },
    { id: 'about-offline', label: 'Beyond work' },
    { id: 'about-together', label: 'Working together' }
  ]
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
      setActiveAboutSection(current)
    }
    update()
    canvas.addEventListener('scroll', update, { passive: true })
    return () => canvas.removeEventListener('scroll', update)
  }, [mode])
  const directoryProjects = workProjects.map(project => ({ slug: project.slug, title: displayProjectTitle(project.name), cover: project.cover }))
  const projectTabs = <div className="mode-tabs" role="tablist" aria-label="Portfolio work">
    <button role="tab" id="tab-product" aria-selected={mode === 'product'} aria-controls="panel-product" className={mode === 'product' ? 'is-active' : ''} onClick={() => changeMode('product')} onKeyDown={moveTab}>Product design</button>
    <button role="tab" id="tab-branding" aria-selected={mode === 'branding'} aria-controls="panel-branding" className={mode === 'branding' ? 'is-active' : ''} onClick={() => changeMode('branding')} onKeyDown={moveTab}>Branding</button>
    <button role="tab" id="tab-lab" aria-selected={mode === 'lab'} aria-controls="panel-lab" className={mode === 'lab' ? 'is-active' : ''} onClick={() => changeMode('lab')} onKeyDown={moveTab}>Lab</button>
    <button role="tab" id="tab-sandbox" aria-selected={mode === 'sandbox'} aria-controls="panel-sandbox" className={mode === 'sandbox' ? 'is-active' : ''} onClick={() => changeMode('sandbox')} onKeyDown={moveTab}>Sandbox</button>
  </div>
  return <div className={`home-shell home-mode-${mode}${railCollapsed ? ' is-rail-collapsed' : ''}`}>
    <aside className={`home-rail${railCollapsed ? ' is-collapsed' : ''}`} aria-label="Malik profile and site navigation">
      <div className="rail-profile">
        <div className="rail-portrait"><img src="/malik-portrait.jpg" alt="Portrait of Temitayo Lawal Malik" /></div>
        <div><h1 className="rail-name">Temitayo Lawal Malik</h1><p className="rail-role">Product &amp; Brand Designer</p></div>
        <button className="rail-collapse" type="button" onClick={toggleRail} aria-label={railCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!railCollapsed}><Icon name="sidebar" /></button>
      </div>
      <div className="rail-actions">
        <a href="/#home" className={`rail-link${mode === 'home' ? ' is-active' : ''}`} aria-current={mode === 'home' ? 'page' : undefined} onClick={event => { event.preventDefault(); changeMode('home') }}><Icon name="home" /><span>Home</span></a>
        <a href="/#projects" className={`rail-link${isProjects ? ' is-active' : ''}`} aria-current={isProjects ? 'page' : undefined} onClick={event => { event.preventDefault(); changeMode(lastProjectMode) }}><Icon name="product" /><span>Projects</span></a>
        <a id="rail-about" href="/#about" className={`rail-link rail-about${mode === 'about' ? ' is-active' : ''}`} aria-current={mode === 'about' ? 'page' : undefined} onClick={event => { event.preventDefault(); changeMode('about') }}><Icon name="user" /><span>About</span></a>
        <a href="/#toolkit" className={`rail-link${mode === 'toolkit' ? ' is-active' : ''}`} aria-current={mode === 'toolkit' ? 'page' : undefined} onClick={event => { event.preventDefault(); changeMode('toolkit') }}><Icon name="lab" /><span>Toolkit</span></a>
      </div>
      <div className="rail-social">
        <div className="rail-settings-wrap">
          <button className="rail-settings" type="button" onClick={() => setSettingsOpen(open => !open)} aria-label="Settings" aria-expanded={settingsOpen}><Icon name="settings" /><span>Settings</span></button>
          {settingsOpen && <div className="rail-settings-popover" role="dialog" aria-label="Appearance settings">
            <span>Theme</span>
            <div className="theme-mode-switch" role="group" aria-label="Theme">
              <button type="button" aria-pressed={theme === 'light'} onClick={() => { if (theme !== 'light') onToggleTheme(); setRopePullCount(count => count + 1) }}><span aria-hidden="true">☀</span><small>Light</small></button>
              <button type="button" aria-pressed={theme === 'dark'} onClick={() => { if (theme !== 'dark') onToggleTheme(); setRopePullCount(count => count + 1) }}><span aria-hidden="true">◐</span><small>Dark</small></button>
            </div>
            <div className="settings-sound-row"><span><b>Sound</b><small>Interface click feedback</small></span><button type="button" role="switch" aria-label="Interface click sound" aria-checked={!clickMuted} onClick={onToggleClickSound}><i /></button></div>
            <p>Uses your system appearance until you choose a mode.</p>
          </div>}
        </div>
        <a className="rail-social-resume" href={contact.resume} target="_blank" rel="noreferrer" aria-label="View Temitayo Lawal Malik résumé in a new tab"><Icon name="file" /><span><strong>Résumé</strong><small>PDF · View</small></span><Icon name="download" /></a>
      </div>
    </aside>
    <div className="home-canvas" role="region" aria-label="Portfolio canvas" tabIndex={0} ref={canvasRef}>
      <div className="canvas-head">
        <strong className="canvas-title">{mode === 'home' ? 'Home' : isProjects ? 'Projects' : mode === 'toolkit' ? 'Toolkit' : 'About'}</strong>
        <SocialLinks />
        <a className="canvas-contact" href={`mailto:${contact.email}`}><Icon name="mail" />Schedule a call</a>
      </div>
      {mode === 'home' ? <section className="home-panel home-landing" key="home" aria-label="Malik introduction">
        <div className="home-landing-copy">
          <h2>Product Designer <span>&amp; Brand Designer</span></h2>
          <p>I design and build digital products end to end, from <strong>discovery to production-ready prototypes.</strong> I also build visual identities that stay coherent across product, campaign, print and digital experiences.</p>
          <small>Lagos, Nigeria · Open to full-time remote roles</small>
        </div>
        <button type="button" className="home-landing-visual" onClick={() => changeMode(lastProjectMode)} aria-label="Open Malik's projects"><img src="/site-preview.jpg" alt="Selected work from Malik's product and brand design portfolio" /></button>
      </section> : mode === 'product' ? <section className="home-panel" key="product" id="panel-product" role="tabpanel" aria-labelledby="tab-product">
        <div className="projects-heading"><h2>Projects</h2>{projectTabs}</div>
        <ProjectStack entries={workProjects.map(project => ({ id: project.slug, index: project.index, title: project.name, descriptor: productLine[project.slug] ?? project.category?.replace(/ \/ /g, ' · ') ?? project.status, live: true, slug: project.slug, label: `P/ ${project.index}`, cover: project.cover, externalUrl: project.externalUrl, mediaNote: project.status === 'LIVE WEBSITE' ? 'Website capture coming soon' : project.status === 'CASE STUDY · MEDIA IN PROGRESS' ? 'Case-study media in progress' : undefined }))} onOpen={slug => foldToProject(() => onProjectOpen(slug))} anchor="product-anchor" />
      </section> : mode === 'branding' ? <section className="home-panel" key="branding" id="panel-branding" role="tabpanel" aria-labelledby="tab-branding">
        <div className="projects-heading"><h2>Projects</h2>{projectTabs}</div>
        <ProjectStack entries={brandingIndex.map(project => ({ id: project.id, index: project.index, title: project.title, descriptor: project.descriptor, live: true, slug: project.slug, label: `B/ ${project.index}`, cover: project.cover }))} onOpen={slug => foldToProject(() => onBrandProjectOpen(slug))} anchor="branding-anchor" />
      </section> : mode === 'lab' ? <section className="home-panel" key="lab" id="panel-lab" role="tabpanel" aria-labelledby="tab-lab">
        <div className="projects-heading"><h2>Projects</h2>{projectTabs}</div>
        {labExperiments.length ? <div className="work-gallery" id="lab-anchor">
          {labExperiments.map(experiment => <button key={experiment.slug} className={`work-tile tile-standard lab-card lab-card-${experiment.slug}`} onClick={() => { if (experiment.slug === 'scythe-night' && window.matchMedia('(max-width: 760px)').matches) { window.location.assign(experiment.liveUrl!); return } foldWithinPortfolio(() => setActiveLab(experiment)) }} aria-label={`${experiment.title} : ${experiment.slug === 'scythe-night' ? 'play game' : 'open interactive preview'}`}>
            <span className="tile-visual" aria-hidden="true">{experiment.cover ? <img src={experiment.cover} alt="" /> : <span className="tile-pending">Image coming soon</span>}</span>
            <span className="tile-meta lab-card-meta"><span className="tile-name">{displayProjectTitle(experiment.title)}</span></span>
            <span className="lab-card-description">{experiment.summary}</span>
            <span className="lab-card-tool"><span>Tool</span>{experiment.badges?.map(badge => <span key={badge}>{badge}</span>)}<strong>{experiment.aiTool === 'Claude' ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siClaude.path} /></svg> : <img src="/openai-logo.svg" alt="" aria-hidden="true" />}{experiment.aiTool}</strong></span>
          </button>)}
        </div> : <div className="empty-panel">
          <div className="empty-well" aria-hidden="true"><span className="tile-pending">Experiments coming soon</span></div>
          <p className="empty-title">Experiments in progress.</p>
          <p className="empty-note">New things will appear here as I build them.</p>
        </div>}
      </section> : mode === 'sandbox' ? <section className="home-panel sandbox-panel" key="sandbox" id="panel-sandbox" role="tabpanel" aria-labelledby="tab-sandbox">
        <div className="projects-heading"><h2>Projects</h2>{projectTabs}</div>
        <div className="sandbox-gallery" id="sandbox-anchor" aria-label="Design explorations">
          {sandboxExplorations.map(({ title, image }) => <figure className="sandbox-piece" key={image}>
            <button type="button" onClick={event => { sandboxTriggerRef.current = event.currentTarget; setActiveSandbox({ title, image }) }} aria-label={`View ${title} enlarged`}>
              <img src={image} alt={`${title} design exploration`} loading="lazy" />
            </button>
            <figcaption>{title}</figcaption>
          </figure>)}
        </div>
      </section> : mode === 'toolkit' ? <section className="home-panel toolkit-panel" key="toolkit" id="panel-toolkit" aria-labelledby="toolkit-title">
        <h2 id="toolkit-title">Toolkit</h2>
        <section className="toolkit-activity"><h3>Activity</h3><div className="toolkit-tabs"><button className="is-active">Design systems</button><button>AI workflow</button></div><div className="toolkit-signal" aria-label="A practical workflow from product thinking to shipped interfaces"><span>DISCOVER</span><i /><span>STRUCTURE</span><i /><span>PROTOTYPE</span><i /><span>SHIP</span></div></section>
        <section className="toolkit-use"><h3>What I use</h3><div className="toolkit-tabs"><button className="is-active">Skills</button><button>AI skills</button><button>Tools</button><button>Methods</button></div><div className="toolkit-groups"><article><span>Design</span><p>Product strategy · UX architecture · Interaction design · Visual systems · Brand identity · Art direction</p></article><article><span>Build</span><p>Production-ready prototyping · HTML · CSS · React collaboration · Design QA</p></article><article><span>AI</span><p>AI product design · Prompt systems · Agent workflows · Evaluation thinking · Responsible AI patterns</p></article><article><span>Tools</span><p>Figma · FigJam · Claude · ChatGPT · Codex · Adobe Creative Suite · Framer</p></article></div></section>
        <section className="toolkit-methods"><h3>Design principles</h3><div className="toolkit-groups"><article><span>Trust &amp; explainability</span><p>Make enough of a system visible for people to make informed decisions.</p></article><article><span>Systems thinking</span><p>Look for relationships, constraints, and effects beyond a single screen.</p></article><article><span>Human-centred AI</span><p>Use intelligence to support judgement while keeping meaningful decisions with people.</p></article><article><span>Privacy &amp; identity</span><p>Treat the information people share as a responsibility, not just an input.</p></article><article><span>Financial inclusion</span><p>Make complex financial experiences clearer and more accessible.</p></article><article><span>Design to build</span><p>Let implementation sharpen the design and expose assumptions early.</p></article></div></section>
        <section className="toolkit-process"><h3>How I work</h3><ol><li><b>01</b><span>Understand</span><p>Map the problem, people, context, and constraints.</p></li><li><b>02</b><span>Simplify</span><p>Reduce complexity without removing what matters.</p></li><li><b>03</b><span>Prototype</span><p>Make assumptions tangible enough to test.</p></li><li><b>04</b><span>Evaluate</span><p>Observe what works, fails, and remains unclear.</p></li><li><b>05</b><span>Refine</span><p>Improve behaviour, clarity, and implementation.</p></li><li><b>06</b><span>Ship</span><p>Move the work into reality and learn from use.</p></li></ol></section>
      </section> : <section className="home-panel" key="about" id="panel-about" role="tabpanel" aria-labelledby="rail-about">
        <h2 className="visually-hidden">About Malik</h2>
        <AboutEditorial experienceRecords={experienceRecords} />
      </section>}
    </div>
    {mode === 'about'
      ? <SectionDirectoryRail sections={aboutSections} activeSection={activeAboutSection} onSectionOpen={scrollAboutSection} />
      : <ProjectDirectoryRail projects={directoryProjects} onOpen={slug => foldToProject(() => onProjectOpen(slug))} />}
    <nav className="yrmn-dock" aria-label="Site navigation">
      <a href="/#home" className={mode === 'home' ? 'is-active' : ''} onClick={event => { event.preventDefault(); changeMode('home') }}><Icon name="home" /><span>Home</span></a>
      <a href="/#projects" className={isProjects ? 'is-active' : ''} onClick={event => { event.preventDefault(); changeMode(lastProjectMode) }}><Icon name="product" /><span>Projects</span></a>
      <a href="/#about" className={mode === 'about' ? 'is-active' : ''} onClick={event => { event.preventDefault(); changeMode('about') }}><Icon name="user" /><span>About</span></a>
      <a href="/#toolkit" className={mode === 'toolkit' ? 'is-active' : ''} onClick={event => { event.preventDefault(); changeMode('toolkit') }}><Icon name="lab" /><span>Toolkit</span></a>
    </nav>
    {activeLab && createPortal(<div className="lab-preview-overlay" role="dialog" aria-modal="true" aria-labelledby="lab-preview-title" onMouseDown={event => { if (event.target === event.currentTarget) setActiveLab(null) }}>
      <div className={`lab-preview-panel lab-preview-${activeLab.previewMode ?? 'mobile'}`}>
        <div className="lab-preview-head"><div><span>LIVE EXPERIMENT</span><h2 id="lab-preview-title">{activeLab.title}</h2></div><button type="button" onClick={() => setActiveLab(null)} aria-label={`Close ${activeLab.title} preview`}>CLOSE <span aria-hidden="true">×</span></button></div>
        <div className="lab-preview-device"><iframe src={activeLab.liveUrl} title={`${activeLab.title} interactive ${activeLab.previewMode ?? 'mobile'} preview`} allow="geolocation" /></div>
        <a href={activeLab.liveUrl} target="_blank" rel="noreferrer">OPEN FULL SITE <span aria-hidden="true">↗</span></a>
      </div>
    </div>, document.body)}
    {activeSandbox && createPortal(<div className="sandbox-lightbox" role="dialog" aria-modal="true" aria-labelledby="sandbox-lightbox-title" onMouseDown={event => { if (event.target === event.currentTarget) closeSandbox() }}>
      <div className="sandbox-lightbox-content">
        <div className="sandbox-lightbox-head"><h2 id="sandbox-lightbox-title">{activeSandbox.title}</h2><button ref={sandboxCloseRef} type="button" onClick={closeSandbox} aria-label={`Close ${activeSandbox.title} image`}>Close <span aria-hidden="true">×</span></button></div>
        <img src={activeSandbox.image} alt={`${activeSandbox.title} design exploration`} />
      </div>
    </div>, document.body)}
  </div>
}

type ProjectStackEntry = { id: string; index: string; title: string; descriptor: string; live: boolean; slug: string; label: string; cover?: string | null; externalUrl?: string; mediaNote?: string }
const displayProjectTitle = (title: string) => title.toLocaleLowerCase().replace(/(^|[\s/-])\p{L}/gu, letter => letter.toLocaleUpperCase())
function ProjectStack({ entries, onOpen, anchor }: { entries: ProjectStackEntry[]; onOpen: (slug: string) => void; anchor: string }) {
  const meta = (entry: ProjectStackEntry) => <span className="project-stack-meta">
    <span className="project-stack-icon">{entry.cover && /\.(avif|gif|jpe?g|png|webp)(?:\?.*)?$/i.test(entry.cover) ? <img src={entry.cover} alt="" /> : <Icon name="product" />}</span>
    <span className="project-stack-info"><span className="project-stack-title">{displayProjectTitle(entry.title)}</span><span className="project-stack-tags">{entry.descriptor.split(/\s*[·/]\s*/).filter(Boolean).map(tag => <small key={tag}>{tag}</small>)}</span></span>
    <span className="project-stack-year">{entry.slug === 'finlancer-app' ? '2025' : '2026'}</span>
  </span>
  return <div className="project-stack" id={anchor}>
    {entries.map(entry => entry.externalUrl
      ? <a key={entry.id} className="project-stack-project is-live" href={entry.externalUrl} target="_blank" rel="noreferrer" aria-label={`${entry.title} : visit live website`}>
          <ProjectStackMedia label={entry.label} source={entry.cover} note={entry.mediaNote} className={entry.slug === 'roomwise' ? 'roomwise-cover' : ''} poster={entry.slug === 'roomwise' ? '/roomwise/videos/roomwise-00-thumbnail-loop.jpg' : entry.slug === 'finlancer-app' ? '/finlancer-app/videos/03-home.jpg' : undefined} />
          {meta(entry)}
        </a>
      : entry.live
      ? <button key={entry.id} type="button" className="project-stack-project is-live" onClick={() => onOpen(entry.slug)} aria-label={`${entry.title} : open case study`}>
          <ProjectStackMedia label={entry.label} source={entry.cover} note={entry.mediaNote} className={entry.slug === 'roomwise' ? 'roomwise-cover' : ''} poster={entry.slug === 'roomwise' ? '/roomwise/videos/roomwise-00-thumbnail-loop.jpg' : entry.slug === 'finlancer-app' ? '/finlancer-app/videos/03-home.jpg' : undefined} />
          {meta(entry)}
        </button>
      : <div key={entry.id} className="project-stack-project is-future">
          <ProjectStackMedia label={entry.label} note="Case study in preparation" />
          {meta(entry)}
        </div>)}
  </div>
}

function SelectedWork({ onProjectOpen, onAllWork }: { onProjectOpen: (slug: string) => void; onAllWork: () => void }) { const selected = workProjects.filter(project => project.featured); return <section className="selected-work" id="selected-work"><div className="section-label">M/ SELECTED WORK <span>{String(selected.length).padStart(2, '0')} PROJECTS</span></div><h2>SELECTED<br />WORK.</h2><div className="selected-work-list">{selected.map(project => <article key={project.slug} className={project.hasCaseStudy ? 'is-ready' : ''}><div className="selected-media" aria-hidden="true"><span>M/ MEDIA {project.index}</span><small>PROJECT CAPTURE<br />PENDING</small></div><div className="selected-project-meta"><span>{project.index} /</span>{project.category && <small>{project.category}</small>}</div><h3>{project.name}</h3>{project.summary && <p>{project.summary}</p>}{project.hasCaseStudy ? <button onClick={() => onProjectOpen(project.slug)}>VIEW CASE <span>↗</span></button> : <span className="case-pending">CASE IN PREPARATION</span>}</article>)}</div><button className="all-work-link" onClick={onAllWork}><span>M/ WORK INDEX<br />ALL PROJECTS</span>VIEW ALL WORK <b>↗</b></button></section> }

function HomeSections({ submit }: { submit: (question: string) => void }) { return <><section className="thinking section" id="thinking"><div className="section-label">M/ THINKING <span>02</span></div><h2>Systems need<br /><em>human</em> judgement.</h2><div className="connect-labels"><span>INTELLIGENCE</span><span>CONTEXT</span><span>UNCERTAINTY</span><span>TRUST</span><span>HUMAN JUDGEMENT</span></div><div className="principles">{principles.map(([number, title, copy, key]) => <article id={`principle-${key}`} key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section className="capabilities section" id="capabilities"><div className="section-label">M/ CONNECT <span>03</span></div><h2>Thinking in<br />relationships.</h2><div className="divide-response"><div><strong>DESIGN</strong><span>PRODUCT THINKING</span><span>UX</span><span>INTERACTION</span><span>VISUAL SYSTEMS</span><span>DESIGN SYSTEMS</span></div><b>/</b><div><strong>CODE</strong><span>HTML</span><span>CSS</span></div><p>PROTOTYPING<br /><b>DESIGN → BUILD</b><em>I use HTML and CSS to get closer to the thing people actually experience.</em></p></div><div className="workflow-response"><strong>AI WORKFLOW</strong><div><span>THINK</span><b>CHATGPT / OPENAI / CLAUDE</b></div><i>↓</i><div><span>DESIGN</span><b>FIGMA / FIGMA MAKE</b></div><i>↓</i><div><span>PROTOTYPE</span><b>LOVABLE</b></div><i>↓</i><div><span>BUILD / ITERATE</span><b>CLAUDE / OPENCODE</b></div><p>AI PRODUCT DESIGN</p><em>I use AI across the process, not as a substitute for the process.</em></div><div className="map"><div id="capability-product">AI PRODUCT DESIGN</div><span>│</span><div>├── PRODUCT THINKING</div><div id="capability-interaction">├── INTERACTION DESIGN</div><div id="capability-prototyping">├── PROTOTYPING</div><div>├── TRUST &amp; SAFETY</div><div id="capability-systems">├── SYSTEMS THINKING</div><button id="capability-ai-workflow" className="workflow-node" onClick={() => submit('What AI tools does Malik use?')}>└── AI WORKFLOW</button></div></section><section className="experience section" id="experience"><div className="section-label">M/ EVOLUTION <span>04</span></div><h2>Learning in<br /><em>public.</em></h2><div className="timeline">{stages.map(([year, role, addition, direction], index) => <div className={direction ? `is-${direction}` : ``} id={`stage-${year}-${index}`} key={`${year}-${role}`}><span>{year}</span><b>{role}</b><small>{addition}</small><i>{direction === `current` ? `→` : `+`}</i></div>)}</div><p className="sequence-note">The tools changed. The problem stayed the same: making complicated things easier to understand and use.</p><p className="experience-note">THE TOOLS CHANGED. THE PRACTICE EXPANDED.<br /><br />THE PROBLEM STAYED THE SAME:<br /><br />MAKING COMPLEX THINGS EASIER TO UNDERSTAND AND USE.</p></section><Contact /></> }

function About() {
  const [openProcess, setOpenProcess] = useState('UNDERSTAND')
  const [openPrinciple, setOpenPrinciple] = useState('TRUST & EXPLAINABILITY')
  const process = [['UNDERSTAND', 'Map the problem, users, context and constraints.'], ['SIMPLIFY', 'Reduce complexity without removing what matters.'], ['PROTOTYPE', 'Make assumptions tangible enough to test.'], ['EVALUATE', 'Observe what works, what fails and what remains unclear.'], ['REFINE', 'Improve behaviour, clarity and implementation.'], ['SHIP', 'Move the work into reality and learn from use.']]
  const cares = [['TRUST & EXPLAINABILITY', 'Making enough of a system visible for people to make informed decisions.'], ['SYSTEMS THINKING', 'Looking for relationships, constraints and the effects that exist beyond one screen.'], ['HUMAN-CENTERED AI', 'Exploring intelligence that supports judgement rather than quietly replacing it.'], ['PRIVACY & IDENTITY', 'Areas I care about when products ask people to share who they are.'], ['FINANCIAL INCLUSION', 'An area I care about where clarity and access can materially matter.'], ['DEVELOPER EXPERIENCE', 'An area I explore through the relationship between design and implementation.']]
  return <section className="about-v2" id="about"><div className="about-hero"><div className="section-label">M/ ABOUT <span>01</span></div><h1>DESIGNING<br />TECHNOLOGY<br />THAT FEELS MORE<br /><em>human.</em></h1><p>I’m a Product Designer working across product thinking, interaction, visual systems, prototyping and increasingly AI product design.</p><div className="about-machine"><span>M/ INTERPRETATION</span><p>VISUAL THINKER<br />PRODUCT DESIGNER<br />SYSTEMS ORIENTED<br />DESIGN + BUILD<br />AI PRODUCT DESIGN</p></div></div><section className="about-background" id="about-background"><div className="section-label">M/ BACKGROUND <span>02</span></div><h2>THE PRACTICE<br /><em>EXPANDED.</em></h2><p className="about-human-note">I didn’t really leave visual design behind. I kept adding new questions to it.</p><div className="background-sequence">{[['VISUAL / BRAND DESIGN', 'COMMUNICATION / COMPOSITION / IDENTITY'], ['PRODUCT DESIGN', 'BEHAVIOUR / USABILITY / USER PROBLEMS'], ['PRODUCT SYSTEMS', 'RELATIONSHIPS / SCALE / COMPLEXITY'], ['DESIGN LEADERSHIP', 'CRITIQUE / COLLABORATION / DECISION-MAKING'], ['DESIGN + BUILD', 'IMPLEMENTATION / FEASIBILITY / ITERATION'], ['AI PRODUCT DESIGN', 'INTELLIGENT BEHAVIOUR / TRUST / UNCERTAINTY / HUMAN JUDGEMENT']].map(([stage, addition], index) => <div key={stage}><span>{String(index + 1).padStart(2, '0')}</span><b>{stage}</b><small>{addition}</small></div>)}</div></section><section className="about-process" id="about-process"><div className="section-label">M/ PROCESS <span>03</span></div><h2>HOW I<br /><em>THINK.</em></h2><div className="process-sequence">{process.map(([stage, detail], index) => <button className={openProcess === stage ? 'is-active' : ''} onClick={() => setOpenProcess(stage)} key={stage}><span>{String(index + 1).padStart(2, '0')}</span><b>{stage}</b><p>{openProcess === stage ? detail : ''}</p></button>)}</div></section><section className="about-principles" id="about-principles"><div className="section-label">M/ PRINCIPLES <span>04</span></div><h2>WHAT I<br /><em>CARE ABOUT.</em></h2><div className="care-list">{cares.map(([title, detail], index) => <button className={openPrinciple === title ? 'is-active' : ''} onClick={() => setOpenPrinciple(title)} key={title}><span>{String(index + 1).padStart(2, '0')}</span><b>{title}</b><p>{openPrinciple === title ? detail : ''}</p></button>)}</div></section><section className="about-working" id="about-working-system"><div className="section-label">M/ WORKING SYSTEM <span>05</span></div><h2>HOW I<br /><em>WORK.</em></h2><div className="working-roles"><div><span>DESIGN</span><p>FIGMA<br />FIGMA MAKE</p></div><div><span>PROTOTYPE</span><p>FIGMA<br />LOVABLE</p></div><div><span>BUILD</span><p>HTML<br />CSS<br />FRAMER<br />CLAUDE<br />OPENCODE</p></div><div><span>THINK / COLLABORATE</span><p>CHATGPT<br />CLAUDE<br />MIRO<br />NOTION</p></div></div><p className="about-human-note">Different tools, different jobs. The design decisions are still mine.</p></section><section className="about-experience" id="about-experience"><div className="section-label">M/ EXPERIENCE <span>06</span></div><h2>SELECTED<br /><em>EXPERIENCE.</em></h2><div className="experience-index"><div className="experience-index-label">PROFESSIONAL RECORD<br />2018–PRESENT</div>{experienceRecords.map(([period, role, organization, location, responsibilities], index) => <article key={`${period}-${organization}`} className={index === 0 ? `is-current` : index === experienceRecords.length - 1 ? `is-origin` : ``}><span>{period}<br />{String(index + 1).padStart(2, `0`)}</span><div><h3>{role}</h3><b>{organization}</b></div><small>{location}</small><ul>{responsibilities.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section><section className="about-offline" id="about-offline"><div className="section-label">M/ OFFLINE <span>07</span></div><h2>WHEN I’M NOT<br /><em>DESIGNING...</em></h2><p>Personal notes are not indexed here yet.</p></section></section>
}

function WorkIndex({ onProjectOpen }: { onProjectOpen: (slug: string) => void }) { return <section className="work-page" id="work"><div className="section-label">M/ WORK <span>INDEX</span></div><h1>SELECTED<br />PRODUCT<br />WORK.</h1><p className="work-intro">A selection of products, systems and experiences I've designed across AI, fintech and digital platforms.</p><div className="work-index">{workProjects.map(project => <article key={project.slug}><button onClick={() => onProjectOpen(project.slug)} aria-label={`Open ${project.name} ${project.hasCaseStudy ? 'case study' : 'case study preparation'}`}><span>{project.index} /</span><div className="work-media" aria-hidden="true">MEDIA / IN PREPARATION</div><h2>{project.name}</h2><small>{project.status}</small></button></article>)}</div></section> }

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

function YousewireCase({ onBack }: { onBack: () => void }) {
  const [activeAct, setActiveAct] = useState(1)
  useEffect(() => { const acts = [...document.querySelectorAll<HTMLElement>('.yousewire-case .case-act')]; const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveAct(Number((entry.target as HTMLElement).dataset.act ?? 1)) }), { threshold: .35 }); acts.forEach(act => observer.observe(act)); return () => observer.disconnect() }, [])
  return <article className="yousewire-case" id="top"><div className="case-progress" aria-label={`Case study progress: act ${activeAct} of 8`}>M/ CASE 003 <span>{String(activeAct).padStart(2, '0')} / 08</span></div><header className="yousewire-hero"><div className="section-label">M/ CASE 003 <span>YOUSEWIRE</span></div><h1>ONE FINANCIAL<br />ECOSYSTEM.<br />TWO VERY<br />DIFFERENT CONTEXTS.</h1><p>A cross-border financial platform designed to help individuals and businesses hold, move, receive, convert, and manage money across currencies and payment networks.</p><dl className="case-metadata"><div><dt>ROLE</dt><dd>Product Designer</dd></div><div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div><div><dt>DESIGN</dt><dd>Figma</dd></div><div><dt>COLLABORATION</dt><dd>Product/Project Managers<br />Developers<br />Stakeholders</dd></div><div><dt>LIVE PRODUCT</dt><dd>Yousewire Console</dd></div></dl><CaseMedia index="01" title="YOUSEWIRE CONSOLE / PRIMARY PRODUCT VIEW" className="case-hero-media" /></header>
    <CaseAct number="01" title="ONE SYSTEM, TWO CONTEXTS" id="yousewire-contexts"><CaseStatement>CROSS-BORDER FINANCE<br />BECOMES COMPLEX<br /><em>VERY QUICKLY.</em></CaseStatement><div className="yousewire-contexts"><section><span>PERSONAL</span><p>Open a wallet<br />Receive money<br />Convert funds<br />Send money<br />Understand transactions</p></section><section><span>BUSINESS</span><p>Manage funds<br />Pay people<br />Control access<br />Approve transactions<br />Track operations<br />Manage compliance<br />Reconcile activity</p></section></div><p className="case-thesis">ONE YOUSEWIRE ACCOUNT.<br />TWO CLEARLY SEGMENTED FINANCIAL CONTEXTS.</p><p className="case-body">Personal and Business share one product ecosystem while navigation, data and responsibilities remain segmented.</p><CaseMediaPair left={{ index:'02', title:'PERSONAL DASHBOARD' }} right={{ index:'03', title:'BUSINESS DASHBOARD' }} /></CaseAct>
    <CaseAct number="02" title="DESIGNING THE COMPLEXITY BOUNDARY" id="yousewire-boundary" dark><CaseStatement>CONSISTENCY<br />WITHOUT<br /><em>UNIFORMITY.</em></CaseStatement><div className="yousewire-boundary"><span>SHARED SYSTEM</span><p>TYPOGRAPHY / COLOR SYSTEM / COMPONENTS / INTERACTION CONVENTIONS / FEEDBACK PATTERNS / NAVIGATION PRINCIPLES</p><i>↓</i><div><section><b>PERSONAL</b>LOWER DENSITY<br />SHALLOWER NAVIGATION<br />DIRECT ACTIONS<br />EVERYDAY MONEY<br />SIMPLER WORKFLOWS</section><section><b>BUSINESS</b>HIGHER DENSITY<br />DEEPER NAVIGATION<br />OPERATIONAL CONTROLS<br />ADMINISTRATION<br />MULTI-STEP WORKFLOWS</section></div></div><p className="case-thesis">THE SYSTEM STAYS CONSISTENT.<br />THE COMPLEXITY CHANGES WITH THE CONTEXT.</p></CaseAct>
    <CaseAct number="03" title="MONEY ACROSS BORDERS" id="yousewire-money"><CaseStatement>MULTIPLE CURRENCIES.<br />DIFFERENT RAILS.<br /><em>ONE ACCOUNT MODEL.</em></CaseStatement><div className="yousewire-wallet">YOUSEWIRE ACCOUNT ↓ CURRENCY WALLETS ↓ BALANCE / ACCOUNT INFORMATION / FUND / SEND / CONVERT</div><div className="yousewire-flow">SELECT CURRENCY ↓ CHECK ELIGIBILITY ↓ VERIFICATION REQUIRED? ↓ VERIFY / CREATE ↓ WALLET ADDED</div><p className="case-pull">COMPLIANCE APPEARS<br />WHEN IT BECOMES RELEVANT.</p><div className="yousewire-flow">ROUTE / DESTINATION ↓ RECIPIENT ↓ AMOUNT + CURRENCY ↓ FEES + EXCHANGE INFORMATION ↓ REVIEW ↓ AUTHENTICATION / CONFIRMATION ↓ PROCESSING ↓ SUCCESS / PENDING / FAILURE</div><CaseMediaPair left={{ index:'04', title:'MULTI-CURRENCY WALLETS' }} right={{ index:'05', title:'SEND MONEY / TRANSFER REVIEW' }} /></CaseAct>
    <CaseAct number="04" title="COMPLIANCE WITHOUT FRICTION" id="yousewire-verification" dark><CaseStatement>COMPLIANCE NEEDED<br />TO BE VISIBLE<br /><em>WITHOUT FEELING HOSTILE.</em></CaseStatement><div className="yousewire-tiers"><section><b>TIER 1</b>CAD 4,500 SINGLE<br />CAD 9,000 / 24 HOURS<br />CAD 40,000 WEEKLY<br />CAD 100,000 MONTHLY</section><section><b>TIER 2</b>CAD 9,000 SINGLE<br />CAD 18,000 / 24 HOURS<br />CAD 50,000 WEEKLY<br />CAD 150,000 MONTHLY</section><section><b>TIER 3</b>CAD 20,000 SINGLE<br />CAD 40,000 / 24 HOURS<br />CAD 150,000 WEEKLY<br />CAD 400,000 MONTHLY</section></div><p className="case-thesis">YOUSEWIRE OWNS THE CONTEXT.<br />THE VERIFICATION PROVIDER OWNS THE VERIFICATION PROCESS.</p><CaseMediaPair left={{ index:'06', title:'VERIFICATION + LIMITS' }} right={{ index:'07', title:'ADDRESS VERIFICATION' }} /></CaseAct>
    <CaseAct number="05" title="FROM WALLET TO OPERATIONS WORKSPACE" id="yousewire-operations"><CaseStatement>A BUSINESS<br />NEEDS MORE<br /><em>THAN A WALLET.</em></CaseStatement><div className="yousewire-operations">BUSINESS CONSOLE ↓ PAY-INS / PAYOUTS / BULK PAYOUTS / BALANCES / DISPUTES / REFERRALS</div><p className="case-body">Bulk payout progression: create batch, choose currency and route, upload or add recipients, validate, resolve invalid rows, review totals, submit, approval, process, review results.</p><p className="case-pull">INVALID ROWS DO NOT HAVE TO<br />BREAK THE ENTIRE MENTAL MODEL.</p><CaseMedia index="08" title="BULK PAYOUT CREATION / VALIDATION / BATCH REVIEW" /><CaseMediaPair left={{ index:'09', title:'PAY-INS + PAYOUTS' }} right={{ index:'10', title:'BALANCES' }} /></CaseAct>
    <CaseAct number="06" title="DESIGNING CONTROL" id="yousewire-control" dark><CaseStatement>MOVING MONEY<br />IS AN ACTION.<br />CONTROLLING WHO CAN MOVE IT<br /><em>IS A SYSTEM.</em></CaseStatement><div className="yousewire-authority">USER ↓ ROLE ↓ PERMISSION ↓ LIMIT ↓ APPROVAL ↓ TRANSACTION ↓ STATE ↓ AUDIT / ACTIVITY</div><div className="yousewire-roles"><section>OWNER<br />ADMIN<br />FINANCE MANAGER<br />APPROVER<br />VIEWER</section><section>CREATE PAYMENTS<br />APPROVE PAYMENTS<br />VIEW REPORTS<br />MANAGE TEAM<br />MANAGE SETTINGS<br />ACCESS SENSITIVE FINANCIAL INFORMATION</section></div><CaseStatement>MONEY DOESN'T<br />JUST SUCCEED<br /><em>OR FAIL.</em></CaseStatement><div className="yousewire-states">EMPTY / LOADING / PENDING / PROCESSING / COMPLETED / FAILED / RESTRICTED / VERIFICATION REQUIRED / UNDER REVIEW / APPROVAL REQUIRED / LIMIT EXCEEDED / PERMISSION DENIED</div><p className="case-thesis">A FINANCIAL STATE SHOULD ANSWER:<br />WHAT HAPPENED? WHAT CAN I DO? DO I NEED TO DO ANYTHING?</p><CaseMediaPair left={{ index:'11', title:'TEAM + ROLES / PERMISSIONS' }} right={{ index:'12', title:'APPROVAL QUEUE / PAYMENT APPROVAL' }} /></CaseAct>
    <CaseAct number="07" title="WHEN THE PRODUCT BECAME AN OPERATING SYSTEM" id="yousewire-settings"><CaseStatement>SETTINGS BECAME<br /><em>A CONTROL CENTER.</em></CaseStatement><div className="yousewire-settings"><section>PERSONAL<br /><small>PROFILE / VERIFICATION + LIMITS / SECURITY / PAYMENT PREFERENCES / NOTIFICATIONS / LINKED ACCOUNTS / DOCUMENTS / REFERRALS / SUPPORT</small></section><section>BUSINESS<br /><small>BUSINESS PROFILE / VERIFICATION + COMPLIANCE / TEAM + ROLES / APPROVAL WORKFLOWS / LIMITS / PAYMENT CONFIGURATION / PAYOUT METHODS / DOCUMENTS / AUDIT / ACTIVITY</small></section></div><CaseStatement>THEN PAYROLL<br />ENTERED<br /><em>THE SYSTEM.</em></CaseStatement><div className="yousewire-payroll">EMPLOYEE ↓ PAY GRADE ↓ EARNINGS + DEDUCTIONS ↓ SALARY COMPONENTS ↓ GROSS MONTHLY PAY ↓ PAYSLIP</div><CaseMediaPair left={{ index:'13', title:'BUSINESS SETTINGS / TEAM SETTINGS' }} right={{ index:'14', title:'PAYROLL / EMPLOYEE PAY CONFIGURATION' }} /></CaseAct>
    <CaseAct number="08" title="COMPLEXITY WHERE IT BELONGS" id="yousewire-reflection" dark><CaseStatement>THE PRODUCT BECAME<br />MORE COMPLEX.<br /><em>THE EXPERIENCE DIDN'T HAVE TO.</em></CaseStatement><div className="yousewire-trust">BEFORE MONEY MOVES: CLEAR SUMMARY / VISIBLE FEES / EXCHANGE INFORMATION / CONFIRMATION<br /><br />WHILE MONEY MOVES: EXPLICIT STATUS / CONSISTENT TERMINOLOGY<br /><br />WHEN SOMETHING CHANGES: RECOVERABLE ERRORS / COMPLIANCE CONTEXT / SECURITY PROMPTS</div><p className="case-body">Designed in Figma, with Product/Project Managers, Developers and Stakeholders around requirements, operational rules, implementation feasibility, edge cases, evolving flows and development handoff.</p><p className="case-closing-thesis">COMPLEX PRODUCTS<br />DO NOT NEED<br />TO FEEL COMPLICATED.</p><a className="yousewire-live" href="https://app.yousewire.com/personal/wallets" target="_blank" rel="noreferrer">VISIT LIVE PRODUCT ↗</a></CaseAct><footer className="yousewire-closing"><div className="section-label">M/ CASE 003 <span>YOUSEWIRE</span></div><h2>COMPLEXITY<br />WHERE IT<br /><em>BELONGS.</em></h2><button onClick={onBack}>← BACK TO WORK</button></footer></article>
}

function NomiCase({ onBack }: { onBack: () => void }) {
  const [activeAct, setActiveAct] = useState(1)
  useEffect(() => {
    const acts = [...document.querySelectorAll<HTMLElement>('.nomi-case .case-act')]
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveAct(Number((entry.target as HTMLElement).dataset.act ?? 1)) }), { threshold: .35 })
    acts.forEach(act => observer.observe(act)); return () => observer.disconnect()
  }, [])
  return <article className="nomi-case" id="top"><div className="case-progress" aria-label={`Case study progress: act ${activeAct} of 8`}>M/ CASE 004 <span>{String(activeAct).padStart(2, '0')} / 08</span></div><header className="nomi-hero"><div className="section-label">M/ CASE 004 <span>NOMI</span></div><h1>LEARNING THAT<br />RESPONDS TO<br /><em>THE LEARNER.</em></h1><p>Nomi is an adaptive learning product designed around a simple idea: learning should respond to the learner, not force every learner through the same path.</p><dl className="case-metadata"><div><dt>ROLE</dt><dd>Product Designer</dd></div><div><dt>SCOPE</dt><dd>Product strategy<br />UX architecture<br />AI interaction design<br />Adaptive-learning flows<br />Design system<br />Brand experience</dd></div><div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div><div><dt>CORE TOOLS</dt><dd>Figma<br />AI-assisted development<br />Frontend implementation</dd></div><div><dt>SUBJECTS</dt><dd>Mathematics<br />Physics<br />Chemistry<br />Biology</dd></div></dl><CaseMedia index="01" title="NOMI HOME / PRIMARY PRODUCT EXPERIENCE" className="case-hero-media" /></header>
    <CaseAct number="01" title="THE GAP" id="nomi-gap"><CaseStatement>EDUCATION DELIVERS CONTENT.<br />FEW PLATFORMS UNDERSTAND<br /><em>THE PERSON CONSUMING IT.</em></CaseStatement><p className="case-body">A learner may understand one concept immediately but struggle with another, repeatedly make the same kind of mistake, need more practice before moving forward, return after a break without knowing what to continue, see progress percentages without understanding what to improve, or ask an AI tutor for help without that tutor understanding the wider learning journey.</p><div className="nomi-gap">{['UNDERSTANDS ONE CONCEPT / STRUGGLES WITH ANOTHER','REPEATS THE SAME KIND OF MISTAKE','NEEDS MORE PRACTICE BEFORE MOVING ON','RETURNS UNSURE WHAT TO CONTINUE','SEES PERCENTAGES WITHOUT DIRECTION','GETS AI HELP WITHOUT JOURNEY CONTEXT'].map((item, index) => <div key={item}><span>0{index + 1}</span>{item}</div>)}</div><p className="case-thesis">THE TASK WASN'T ANOTHER DASHBOARD.<br />IT WAS A PRODUCT THAT OBSERVES, RESPONDS, RECOMMENDS,<br />AND KEEPS THE LEARNER IN CONTROL.</p></CaseAct>
    <CaseAct number="02" title="THE ADAPTIVE LOOP" id="nomi-loop" dark><CaseStatement>ONE LOOP.<br />FIVE MOVEMENTS.<br /><em>LEARNING THAT RESPONDS.</em></CaseStatement><div className="nomi-loop">LEARN<span>↓</span>PRACTISE<span>↓</span>EVALUATE<span>↓</span>ADAPT<span>↓</span>CONTINUE</div><p className="case-body">When a learner struggles with Factorisation, Nomi does not simply mark the answer incorrect and move on. The experience can encourage another attempt, recommend strengthening the concept, surface related learning, and use that information to shape what the learner sees next.</p><p className="case-pull">ASSESSMENT STOPS BEING AN ENDPOINT.<br />IT BECOMES AN INPUT FOR THE NEXT LEARNING DECISION.</p></CaseAct>
    <CaseAct number="03" title="FIVE PRINCIPLES" id="nomi-principles"><CaseStatement>ADAPT<br />WITHOUT TAKING AWAY<br /><em>CONTROL.</em></CaseStatement><div className="nomi-principles">{[['ADAPTATION RECOMMENDS','The interface never makes the learner feel trapped inside an algorithmic path. Subjects, lessons and practice remain explorable.'],['FEEDBACK LEADS SOMEWHERE','Correct and Incorrect are not enough. Feedback explains what happens next: continue, try again, revisit, or ask Nomi.'],['AI HAS A DEFINED JOB','Nomi is not an all-purpose chatbot. The AI exists inside the learning context: to explain, guide, reinforce and recommend.'],['PROGRESS FEELS HUMAN','Supportive language, contextual recommendations, learning states and the Nomi character replace bare percentages and charts.'],['PERSONALITY SUPPORTS USABILITY','The visual identity is playful; the product stays structured and calm. The character and colour warm the task without competing with it.']].map(([title, copy], index) => <div key={title}><span>0{index + 1}</span><b>{title}.</b><p>{copy}</p></div>)}</div></CaseAct>
    <CaseAct number="04" title="THE CORE EXPERIENCE" id="nomi-architecture" dark><CaseStatement>FIVE AREAS.<br /><em>ONE ADAPTIVE SYSTEM.</em></CaseStatement><p className="case-body">The core learner experience is organised around five primary areas, keeping the product understandable while the adaptive system operates across every part of it.</p><div className="nomi-areas"><div><b>HOME</b><p>RESUME LEARNING<br />RECOMMENDATIONS<br />EXPLORE SUBJECTS<br />RECENT ACTIVITY</p></div><div><b>LEARN</b><p>SUBJECTS<br />TOPICS<br />STRUCTURED LEARNING PATHS</p></div><div><b>PRACTICE</b><p>TEST UNDERSTANDING<br />GENERATE PERFORMANCE SIGNALS</p></div><div><b>NOMI</b><p>CONTEXTUAL<br />AI LEARNING SUPPORT</p></div><div><b>PROGRESS</b><p>LEARNING ACTIVITY<br />MASTERY<br />AREAS THAT NEED ATTENTION</p></div></div><CaseMediaPair left={{ index:'02', title:'NOMI HOME', className:'tier-secondary' }} right={{ index:'03', title:'LEARN / SUBJECTS + TOPICS', className:'tier-detail' }} /><CaseMediaPair left={{ index:'04', title:'PRACTICE', className:'tier-detail' }} right={{ index:'05', title:'NOMI AI COMPANION', className:'tier-secondary' }} /><CaseMedia index="06" title="PROGRESS" className="tier-detail" /></CaseAct>
    <CaseAct number="05" title="ADAPTATION IN THE ORDINARY" id="nomi-adapt"><CaseStatement>THE NEXT BEST ACTION<br />BECOMES THE<br /><em>HOME SCREEN.</em></CaseStatement><p className="case-body">Instead of a dense dashboard, Home answers one question: <strong>WHAT SHOULD I DO NEXT?</strong> The learner sees the lesson or concept they were working on, a clear Continue practice action, a recommendation from Nomi, available subjects, and recent activity.</p><CaseMediaPair left={{ index:'07', title:'NOMI HOME / CONTINUE LEARNING', className:'tier-primary' }} right={{ index:'08', title:'NOMI HOME / RECOMMENDATION', className:'tier-detail' }} /><p className="case-thesis">LEARNER INTENT SITS ABOVE.<br />SYSTEM GUIDANCE SITS DIRECTLY BELOW IT.</p><CaseStatement>PRACTICE MAKES THE<br />ADAPTIVE MODEL<br /><em>VISIBLE.</em></CaseStatement><div className="nomi-feedback"><section><span>CORRECT</span><h3>NICE WORK.</h3><p>The interface confirms the answer and encourages progression to something more challenging. Success can increase challenge.</p></section><section><span>INCORRECT</span><h3>NOT QUITE.</h3><p>Avoiding punitive language, the system can explain that the question builds on an earlier idea and encourage revisiting it before returning. Difficulty can trigger reinforcement.</p></section></div><p className="case-pull">NO ABSTRACT "AI MODE."<br />ADAPTATION THROUGH ORDINARY PRODUCT INTERACTIONS.</p><CaseMediaPair left={{ index:'09', title:'PRACTICE / QUESTION', className:'tier-primary' }} right={{ index:'10', title:'PRACTICE / NICE WORK', className:'tier-secondary' }} /><CaseMediaPair left={{ index:'11', title:'PRACTICE / NOT QUITE + REINFORCEMENT', className:'tier-secondary' }} right={{ index:'12', title:'LEARN / SUBJECT-TOPIC-LEARNING UNITS', className:'tier-detail' }} /></CaseAct>
    <CaseAct number="06" title="NOMI, THE COMPANION" id="nomi-ai" dark><CaseStatement>THE SYSTEM IS NOT<br />THE CHAT INTERFACE.<br /><em>THAT WAS A DESIGN DECISION.</em></CaseStatement><p className="case-body">One of the most important product decisions was separating <strong>Nomi the system</strong> from <strong>Nomi the chat interface</strong>. The character appears across the experience in recommendations and feedback, while the dedicated Nomi area gives learners a place for deeper assistance.</p><div className="nomi-intent"><span>EXPLAIN CONCEPTS</span><i>↓</i><span>HELP REASON THROUGH A PROBLEM</span><i>↓</i><span>PROVIDE ADDITIONAL GUIDANCE</span><i>↓</i><span>REINFORCE WEAK AREAS</span><i>↓</i><span>RECOMMEND NEXT ACTIONS</span><i>↓</i><span>SUPPORT THE WIDER ADAPTIVE EXPERIENCE</span></div><p className="case-thesis">THE AI LAYER BECOMES PART OF THE PRODUCT ARCHITECTURE.<br />NOT AN ISOLATED FEATURE.</p><CaseStatement>INTELLIGENCE<br />EXPRESSED AS<br /><em>PRODUCT STATES.</em></CaseStatement><div className="nomi-flow">01 CHOOSE OR RESUME A CONCEPT ↓ 02 STUDY OR PRACTISE IT ↓ 03 THE SYSTEM OBSERVES THE OUTCOME ↓ 04 PERFORMANCE UPDATES THE LEARNER'S STATE ↓ 05 NOMI INTERPRETS THAT STATE ↓ 06 THE INTERFACE RECOMMENDS AN APPROPRIATE NEXT ACTION ↓ 07 THE LEARNER REMAINS FREE TO FOLLOW OR EXPLORE ↓ 08 FUTURE PRACTICE PROVIDES NEW SIGNALS</div><p className="case-pull">VISIBLE ENOUGH TO FEEL USEFUL.<br />NOT SO VISIBLE THE LEARNER FEELS MANAGED BY A MACHINE.</p><CaseStatement>PROGRESS TURNS<br />DATA INTO<br /><em>DIRECTION.</em></CaseStatement><p className="case-body">Progress answers more than <strong>how much have I completed?</strong> It also answers <strong>how am I doing, and where should I focus?</strong> Progress connects activity and performance back to the journey, becoming another input into Nomi's recommendations.</p><CaseMediaPair left={{ index:'13', title:'NOMI / CONTEXTUAL EXPLANATION', className:'tier-primary' }} right={{ index:'14', title:'NOMI / LEARNING GUIDANCE', className:'tier-secondary' }} /><CaseMediaPair left={{ index:'15', title:'NOMI / RECOMMENDED NEXT ACTION', className:'tier-detail' }} right={{ index:'16', title:'PROGRESS / OVERVIEW', className:'tier-primary' }} /><CaseMediaPair left={{ index:'17', title:'PROGRESS / MASTERY', className:'tier-secondary' }} right={{ index:'18', title:'RECOMMENDATION', className:'tier-detail' }} /></CaseAct>
    <CaseAct number="07" title="PERSONALITY, 3D + EDGE CASES" id="nomi-brand"><CaseStatement>PERSONALITY SHOULD<br />SUPPORT USABILITY.<br /><em>NOT COMPETE WITH IT.</em></CaseStatement><p className="case-body">Nomi the character became a contextual communication layer, used where emotion or guidance adds value rather than everywhere.</p><div className="nomi-moods">{[['ENCOURAGEMENT','KEEP GOING'],['CURIOSITY','WHAT COULD BE NEXT?'],['REINFORCEMENT','THAT IDEA STICKS'],['CHALLENGE','TRY A HARDER ONE'],['CELEBRATION','NICE WORK']].map(([mood, line], index) => <div key={mood}><span>0{index + 1}</span><b>{mood}</b><i>{line}</i></div>)}</div><CaseStatement>FROM ISOMETRIC GRAPHICS<br />TO A CONSISTENT<br /><em>3D SUBJECT IDENTITY.</em></CaseStatement><p className="case-body">Earlier subject visuals felt disconnected from the character. I moved the subject system toward a consistent 3D language where each subject stands out on its own while the product stays cohesive, using the illustrations selectively in high-value learning contexts and keeping navigation on simpler functional icons.</p><CaseMediaPair left={{ index:'19', title:'NOMI CHARACTER STATES', className:'tier-detail' }} right={{ index:'20', title:'3D SUBJECT ILLUSTRATIONS', className:'tier-secondary' }} /><CaseStatement>A WARM CREAM CANVAS.<br /><em>PRIMARY PURPLE.</em></CaseStatement><p className="case-body">The interface combines a warm Cream canvas with Primary Purple, Bricolage Grotesque for expressive headings, Inter for interface text, white on primary actions for contrast, subtle container borders, rounded surfaces, and functional line icons.</p><CaseMediaPair left={{ index:'21', title:'AUTHENTICATION / SPLIT SCREEN', className:'tier-secondary' }} right={{ index:'22', title:'WELCOME / UNAUTHENTICATED', className:'tier-detail' }} /><CaseStatement>THE 404 IS NOT<br />AN ERROR PAGE.<br /><em>IT'S A BRANDED MOMENT.</em></CaseStatement><div className="nomi-404"><span>CURIOUS NOMI AT WORK</span><h3>HMM, THIS PAGE<br />WANDERED OFF.</h3><p>A dead end becomes a small branded interaction, one example of treating edge cases as product experiences alongside authentication, empty states, metadata, favicons, application icons, social previews and a branded responsive set of states.</p></div><CaseMediaPair left={{ index:'23', title:'BRAND IDENTITY HIERARCHY', className:'tier-detail' }} right={{ index:'24', title:'404 / CURIOUS NOMI', className:'tier-detail' }} /><CaseMedia index="25" title="SOCIAL SHARING PREVIEW / OPEN GRAPH" className="tier-detail" /></CaseAct>
    <CaseAct number="08" title="THE SYSTEM THAT LEARNS" id="nomi-reflection" dark><CaseStatement>THE AI IS NOT THE EXPERIENCE.<br />THE RELATIONSHIP<br /><em>IS.</em></CaseStatement><p className="case-body">Practice informs progress. Progress informs recommendations. Recommendations influence the next learning action. The AI companion connects those moments. That system is what makes the product adaptive.</p><div className="nomi-implementation">REUSABLE COMPONENTS / SHARED BUTTON VARIANTS / DESIGN TOKENS / SUBJECT VISUAL MAPPINGS / RESPONSIVE BEHAVIOUR / SEMANTIC STATES / ROUTE BEHAVIOUR / ASSET PRODUCTION / ACCESSIBILITY / TESTABLE UI STATES / CONSISTENT FEEDBACK PATTERNS</div><p className="case-body">Designing closer to implementation exposed decisions static screens could not reveal. A button colour was not a one-screen correction. It became a shared system rule across authentication, learning cards, practice, profile flows and error states. The same applied to borders, mascot usage, typography and brand assets.</p><p className="case-thesis">DESIGNED CLOSE TO IMPLEMENTATION.<br />VALIDATED BY LINT, TYPE CHECKS, TESTS AND PRODUCTION BUILDS.</p><div className="nomi-outcome">{[['STRUCTURED MULTI-SUBJECT LEARNING','Mathematics, Physics, Chemistry, Biology'],['ADAPTIVE PRACTICE + FEEDBACK','Challenge, reinforcement, recommendations'],['CONTEXTUAL AI SUPPORT','Nomi as learning companion, not blank chatbot'],['LEARNER PROGRESS EXPERIENCES','Data becomes direction'],['REUSABLE VISUAL + COMPONENT SYSTEM','Tokens, borders, mascot usage, typography'],['PRODUCTION-READY BRAND ASSETS','Favicon, PWA, social metadata, edge states']].map(([title, copy]) => <div key={title}><b>{title}</b><p>{copy}</p></div>)}</div><CaseMediaPair left={{ index:'26', title:'APP ICONS / FAVICON / PWA', className:'tier-detail' }} right={{ index:'27', title:'VISUAL SYSTEM / SUBJECT + STATE COLOURS', className:'tier-detail' }} /><CaseMedia index="28" title="SHARED BUTTON VARIANTS / COMPONENT SYSTEM" className="tier-detail" /><p className="case-body">Nomi does not just provide another place to study. It is designed to become more useful as the learner uses it.</p></CaseAct><footer className="nomi-closing"><div className="section-label">M/ CASE 004 <span>NOMI</span></div><h2>LEARNS HOW<br />YOU <em>LEARN.</em></h2><p>Practice informs progress. Progress informs recommendations. Recommendations influence the next learning action. Nomi the companion connects those moments.</p><button onClick={onBack}>← BACK TO WORK</button><span>NEXT CASE<br />HANYA</span></footer></article>
}

function HanyaCase({ onBack }: { onBack: () => void }) {
  const [activeAct, setActiveAct] = useState(1)
  useEffect(() => {
    const acts = [...document.querySelectorAll<HTMLElement>('.hanya-case .case-act')]
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveAct(Number((entry.target as HTMLElement).dataset.act ?? 1)) }), { threshold: .35 })
    acts.forEach(act => observer.observe(act)); return () => observer.disconnect()
  }, [])
  return <article className="hanya-case" id="top"><div className="case-progress" aria-label={`Case study progress: act ${activeAct} of 8`}>M/ CASE 002 <span>{String(activeAct).padStart(2, '0')} / 08</span></div><header className="hanya-hero"><div className="section-label">M/ CASE 002 <span>HANYA</span></div><h1>HELPING PEOPLE<br />KNOW WHERE<br />TO GO NEXT.</h1><p>An AI-assisted healthcare navigator that helps people understand what kind of care to seek next, without pretending to diagnose them.</p><dl className="case-metadata"><div><dt>ROLE</dt><dd>Product Designer +<br />Frontend Implementation</dd></div><div><dt>SCOPE</dt><dd>Product strategy<br />UX flows<br />Interaction design<br />Safety architecture<br />UI design<br />Prototyping<br />Frontend implementation</dd></div><div><dt>PLATFORM</dt><dd>Responsive web application</dd></div><div><dt>TOOLS</dt><dd>Figma<br />React<br />TypeScript<br />Vite<br />OpenAI-ready AI layer</dd></div><div><dt>STATUS</dt><dd>Functional MVP</dd></div></dl><CaseMedia index="01" title="HANYA / UNDERSTANDING - PRIMARY PRODUCT VIEW" className="case-hero-media" /></header>
    <CaseAct number="01" title="THE NAVIGATION GAP" id="hanya-navigation-gap"><CaseStatement>PEOPLE DESCRIBE<br />SYMPTOMS.<br /><em>HEALTHCARE SYSTEMS<br />ASK THEM TO CHOOSE SERVICES.</em></CaseStatement><div className="hanya-gap"><section><span>WHAT THE USER KNOWS</span><p>“I have a red, teary eye.”</p></section><i>↓</i><section><span>THE GAP</span><p>“What kind of care do I actually need?”</p></section><i>↓</i><section><span>WHAT HEALTHCARE DIRECTORIES EXPECT</span><p>“Choose a specialty or provider.”</p></section></div><p className="case-thesis">HOW MIGHT WE GUIDE SOMEONE TOWARD APPROPRIATE CARE<br />WITHOUT MAKING HANYA FEEL LIKE A DOCTOR?</p><div className="hanya-constraints">{['NATURAL LANGUAGE FIRST','PROGRESSIVE UNDERSTANDING','SAFETY BEFORE COMPLETION','GUIDANCE, NOT DIAGNOSIS'].map((item,index) => <div key={item}><span>0{index + 1}</span>{item}</div>)}</div></CaseAct>
    <CaseAct number="02" title="THREE DECISIONS" id="hanya-journey" dark><CaseStatement>I REDUCED<br />THE EXPERIENCE<br />TO <em>THREE DECISIONS.</em></CaseStatement><div className="hanya-three"><span>UNDERSTANDING</span><i>↓</i><span>NEXT STEP</span><i>↓</i><span>FIND CARE</span></div><div className="hanya-flow">WELCOME ↓ UNDERSTANDING ↓ FOLLOW-UP ↓ SAFETY CHECK <b>EMERGENCY ESCALATION</b> <span>GUIDANCE ↓ NEXT STEP ↓ FIND CARE ↓ PROVIDER RESULTS ↓ PROVIDER DETAIL</span></div><CaseMedia index="02" title="THREE-STAGE PROGRESS INDICATOR" /></CaseAct>
    <CaseAct number="03" title="DESIGNING UNDERSTANDING" id="hanya-understanding"><CaseStatement>THE CONVERSATION<br />IS STRUCTURED<br />UNDERNEATH,<br /><em>EVEN WHEN IT FEELS NATURAL.</em></CaseStatement><p className="case-body">“I have a red, teary eye and it has been bothering me since yesterday.”</p><div className="hanya-context-flow"><span>NATURAL LANGUAGE</span><i>↓</i><span>STRUCTURED CONTEXT</span><i>↓</i><span>WHAT IS STILL MISSING?</span><i>↓</i><span>NEXT USEFUL QUESTION</span></div><CaseMediaPair left={{ index: '03', title: 'UNDERSTANDING / INITIAL CONCERN' }} right={{ index: '04', title: 'UNDERSTANDING / FOLLOW-UP' }} /><CaseMedia index="05" title="UNDERSTANDING / POPULATED HANYA UNDERSTANDS" /><p className="case-pull">NATURAL LANGUAGE IN<br />→<br />STRUCTURED CONTEXT UNDERNEATH</p></CaseAct>
    <CaseAct number="04" title="THE AI BOUNDARY" id="hanya-ai-boundary" dark><CaseStatement>THE AI WAS<br />NOT ALLOWED<br />TO OWN<br /><em>THE SAFETY DECISION.</em></CaseStatement><p className="case-body">I separated conversational intelligence from healthcare pathway logic.</p><div className="hanya-boundary"><section><span>LAYER 01</span><h3>AI / CONVERSATIONAL LAYER</h3><p>USER LANGUAGE<br />EXTRACTION<br />CONVERSATIONAL RESPONSE</p></section><i>↓</i><section><span>LAYER 02</span><h3>DETERMINISTIC HANYA ENGINE</h3><p>CONTEXT ACCUMULATION<br />SAFETY RULES<br />MISSING FIELDS<br />PATHWAY SELECTION<br />PROVIDER MATCHING</p></section><i>↓</i><section><span>LAYER 03</span><h3>PRODUCT OUTCOME</h3><p>CONTINUE CONVERSATION<br />RECOMMEND NEXT STEP<br />EMERGENCY ESCALATION<br />FIND CARE</p></section></div><p className="case-thesis">THE MODEL ASSISTS INTERPRETATION.<br />THE PRODUCT ENGINE CONTROLS THE HEALTHCARE PATHWAY.</p></CaseAct>
    <CaseAct number="05" title="SAFETY INTERRUPTS THE JOURNEY" id="hanya-safety"><CaseStatement>SAFETY<br />INTERRUPTS<br /><em>THE NORMAL JOURNEY.</em></CaseStatement><div className="hanya-interrupt"><span>ROUTINE CONTEXT<br /><b>CONTINUE NAVIGATOR</b></span><span>POTENTIAL EMERGENCY PATTERN<br /><b>INTERRUPT FLOW<br />↓<br />EMERGENCY ACTION</b></span></div><CaseMedia index="06" title="EMERGENCY / PLEASE SEEK EMERGENCY CARE NOW" /><p className="case-body">The experience gives clear instruction to seek emergency care with an emergency call action and concise supporting language. Hanya cannot determine or rule out a medical emergency, so provider browsing is deliberately removed.</p><p className="case-pull">WHEN SAFETY BECOMES THE PRIORITY,<br />SECONDARY DECISIONS DISAPPEAR.</p></CaseAct>
    <CaseAct number="06" title="FROM GUIDANCE TO CARE" id="hanya-guidance" dark><CaseStatement>HANYA GIVES<br />DIRECTION<br /><em>WITHOUT PRESENTING<br />A DIAGNOSIS.</em></CaseStatement><p className="case-body">“Starting with a primary care clinician would be a reasonable next step. They can assess what you're experiencing and refer you if needed.”</p><div className="hanya-actions"><span>01<br />FIND PRIMARY CARE</span><span>02<br />LEARN MORE</span></div><CaseMedia index="07" title="GUIDANCE / BASED ON WHAT YOU'VE SHARED" /><CaseStatement>PROVIDER SEARCH<br />BEGINS WITH CONTEXT<br />THE USER HAS<br /><em>ALREADY GIVEN.</em></CaseStatement><p className="case-body">Recommended care type, location, availability, consultation cost, insurance compatibility and match reason carry into Find Care. Guidance becomes an actionable provider choice.</p><CaseMediaPair left={{ index: '08', title: 'FIND CARE / RESULTS' }} right={{ index: '09', title: 'PROVIDER DETAIL / SUNRISE CLINIC IKEJA' }} /></CaseAct>
    <CaseAct number="07" title="BUILDING THE SYSTEM" id="hanya-system"><CaseStatement>THE PRODUCT<br />STILL NEEDED<br />TO WORK<br /><em>BEFORE LIVE AI USAGE.</em></CaseStatement><div className="hanya-fallback"><section><span>MOCK / FALLBACK MODE</span><p>Pattern-based extraction<br />Same context structure<br />Same safety engine<br />Same pathway logic<br />No paid API required</p></section><section><span>OPENAI-READY MODE</span><p>Model-assisted extraction<br />Same context structure<br />Same safety engine<br />Same pathway logic<br />API configuration required</p></section></div><p className="case-thesis">DIFFERENT INTERPRETATION LAYER.<br />SAME SAFETY AND NAVIGATION ARCHITECTURE.</p><div className="hanya-tests"><span><b>263</b>TESTS PASSING</span><span><b>13</b>TEST FILES</span><span><b>TYPESCRIPT</b>CLEAN</span><span><b>PRODUCTION BUILD</b>PASSING</span></div><div className="hanya-iterations">{[['REPEATING CONVERSATION','CONTEXT-AWARE PROGRESSION'],['DEAD “VIEW DETAILS” ACTION','PROVIDER DETAIL STATE'],['STATIC HANYA LOGO','PERSISTENT HOME NAVIGATION'],['EMERGENCY PROVIDER BROWSING','FOCUSED EMERGENCY ESCALATION']].map(([before, after], index) => <div key={before}><span>0{index + 1}</span><p>{before}<b>→</b>{after}</p></div>)}</div><p className="case-pull">A HEALTHCARE NAVIGATION EXPERIENCE SHOULD REDUCE DECISIONS<br />AT THE MOMENTS WHEN USERS HAVE THE LEAST CAPACITY TO MAKE THEM.</p></CaseAct>
    <CaseAct number="08" title="THE NEXT DECISION" id="hanya-reflection" dark><CaseStatement>ONE CONVERSATION.<br />ONE CLEARER<br /><em>NEXT STEP.</em></CaseStatement><div className="hanya-final-flow">DESCRIBE WHAT IS HAPPENING ↓ CLARIFY THE CONCERN ↓ EVALUATE SAFETY ↓ RECOMMEND A NEXT STEP ↓ FIND RELEVANT CARE</div><CaseMedia index="10" title="FINAL NAVIGATOR JOURNEY / WELCOME TO PROVIDER DETAIL" /><div className="hanya-reflection">WHAT SHOULD THE MODEL BE RESPONSIBLE FOR?<br /><br />WHICH DECISIONS NEED DETERMINISTIC CONTROL?<br /><br />HOW DO I SHOW USERS WHAT THE SYSTEM UNDERSTANDS?<br /><br />WHAT HAPPENS WHEN THE AI SERVICE IS UNAVAILABLE?</div><p className="case-closing-thesis">THE AI IS NOT THE INTERFACE.<br />THE USER'S NEXT DECISION IS.</p><div className="hanya-outcome"><span>FUNCTIONAL RESPONSIVE MVP</span><p>natural-language healthcare intake<br />multi-turn context accumulation<br />structured understanding<br />deterministic emergency escalation<br />care-pathway guidance<br />provider discovery and detail views<br />insurance-aware provider information<br />mock/fallback operation<br />OpenAI-ready service boundary<br />automated regression coverage<br />production deployment</p></div></CaseAct>
    <footer className="hanya-closing"><div className="section-label">M/ CASE 002 <span>HANYA</span></div><h2>GUIDANCE FOR<br />THE <em>NEXT DECISION.</em></h2><p>An AI-assisted healthcare navigation MVP built around guidance, safety and human judgement.</p><button onClick={onBack}>← BACK TO WORK</button></footer></article>
}

function PrimaCase({ onBack }: { onBack: () => void }) {
  const [activeLayer, setActiveLayer] = useState('CREDENTIAL')
  const [activeAct, setActiveAct] = useState(1)
  const layers = ['CUSTOMER DID', 'CREDENTIAL', 'ISSUER', 'CRYPTOGRAPHIC PROOF', 'CREDENTIAL STATUS', 'MERCHANT POLICY', 'PAYMENT AUTHORIZATION', 'SETTLEMENT']
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const acts = [...document.querySelectorAll<HTMLElement>('.prima-case .case-act')]
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveAct(Number((entry.target as HTMLElement).dataset.act ?? 1)) }), { threshold: .35 })
    acts.forEach(act => observer.observe(act))
    return () => observer.disconnect()
  }, [])
  return <article className="prima-case" id="top"><div className="case-progress" aria-label={`Case study progress: chapter ${activeAct} of 9`}>M/ CASE 001 <span>{String(activeAct).padStart(2, '0')} / 09</span></div><header className="prima-hero"><div className="section-label">M/ CASE 001 <span>PRIMA</span></div><h1>DESIGNING TRUST<br />FOR PAYMENTS WITHOUT<br />TRADITIONAL<br />PAYMENT RAILS.</h1><p>Prima is an AI-assisted verification operating system that helps merchants verify decentralized identities and credentials, investigate suspicious transactions, and make informed settlement decisions.</p><dl className="case-metadata"><div><dt>ROLE</dt><dd>Product Designer</dd></div><div><dt>SCOPE</dt><dd>Product Strategy<br />UX/UI Design<br />AI Experience<br />Prototyping</dd></div><div><dt>PLATFORM</dt><dd>Merchant Web Application</dd></div><div><dt>PROJECT TYPE</dt><dd>Speculative Product Concept</dd></div><div><dt>PROTOTYPE</dt><dd>Interactive Frontend</dd></div></dl><CaseMedia index="01" title="OPERATIONS DASHBOARD" className="case-hero-media" /></header>
    <CaseAct chapter number="01" title="PROBLEM" id="prima-premise"><CaseStatement className="prima-statement-primary">VERIFICATION WAS HAPPENING.<br />UNDERSTANDING WASN'T.</CaseStatement><CaseStatement className="prima-statement-heading">WHAT HAPPENS TO MERCHANT TRUST<br />WHEN THE PAYMENT RAILS<br />WE RELY ON DISAPPEAR?</CaseStatement><p className="case-body">Prima explores a future where decentralized identity, Verifiable Credentials and digital currencies have become part of everyday retail payments. A customer can authorize a payment directly from a digital wallet, without relying on the traditional card infrastructure merchants use today. But removing those intermediaries creates another problem.</p><p className="prima-human-moment">CAN I TRUST<br />THIS TRANSACTION<br />ENOUGH TO ACCEPT IT?</p><p className="case-body">The merchant still needs to know whether the person, credential and transaction in front of them can be trusted. Prima became my exploration of what the merchant side of that future could look like.</p><p className="case-body">A decentralized payment can fail for very different reasons. A credential may have expired. Its cryptographic proof may be invalid. The issuing authority may be unavailable. The credential could have been revoked. A presentation might be replayed. Or the payment itself may simply be behaving unusually.</p><ul className="prima-fail-examples"><li>CRYPTOGRAPHIC PROOF<br /><b>FAILED</b></li><li>CREDENTIAL<br /><b>REVOKED</b></li><li>ISSUER<br /><b>UNAVAILABLE</b></li></ul><p className="case-body">For a merchant, reducing all of those situations to a red FAILED status creates another problem.</p><CaseStatement className="prima-statement-heading">WHAT EXACTLY FAILED,<br />AND WHAT SHOULD<br />I DO NEXT?</CaseStatement><p className="case-body">That shifted the project from designing a payment verifier to designing an operational system for understanding trust.</p></CaseAct>
    <CaseAct chapter number="02" title="SYSTEM" id="prima-system" dark><CaseStatement className="prima-statement-primary">THE SYSTEM<br />KNEW WHAT FAILED.<br />THE HUMAN DIDN'T.</CaseStatement><p className="case-body">Underneath a single verification are several independent checks. Each can succeed, fail or become temporarily indeterminate. The design challenge was therefore not to hide this complexity completely. It was to decide how much of it each person needed to see, and when.</p><div className="verification-architecture" aria-label="Verification architecture. Customer DID, credential, issuer, cryptographic proof, credential status, merchant policy, payment authorization, settlement.">{layers.map(layer => <button className={activeLayer === layer ? 'is-active' : ''} onClick={() => setActiveLayer(layer)} key={layer}><span>{layer}</span><small>{activeLayer === layer ? layer === 'SETTLEMENT' ? 'FINAL SYSTEM STATE' : 'INDEPENDENT CHECK' : ''}</small></button>)}</div><p className="case-body">A cashier needs a clear outcome. An operator needs to understand what requires attention. An investigator needs access to the evidence behind that outcome. This became the foundation of Prima's information architecture.</p></CaseAct>
    <CaseAct chapter number="03" title="AI DECISION" id="prima-ai-boundary"><CaseStatement className="prima-statement-primary">I SEPARATED<br />VERIFICATION FROM<br /><em>interpretation.</em></CaseStatement><p className="case-body">Introducing AI created an important product decision. If Prima used AI to determine whether cryptographic evidence was valid, the most important decision in the system would become probabilistic. That didn't make sense. So I separated the system into two layers.</p><EditorialNote label="DESIGN DECISION">AI should help interpret deterministic evidence, not decide whether that evidence is valid.</EditorialNote><div className="case-comparison"><section><span>DETERMINISTIC<br />VERIFICATION</span><h3>ESTABLISHES:<br />WHAT THE EVIDENCE SAYS</h3><p>DID Resolution<br />Credential Proof<br />Issuer Information<br />Credential Status<br />Merchant Policy<br />Payment Authorization</p><b>VERIFIED<br />FAILED<br />INDETERMINATE</b></section><section><span>AI-ASSISTED<br />INVESTIGATION</span><h3>HELPS HUMANS UNDERSTAND:<br />WHAT THE EVIDENCE MEANS</h3><p>Failure Explanation<br />Evidence Correlation<br />Probable Causes<br />Anomaly Interpretation<br />Recommended Actions</p><b>ANALYSIS<br />EVIDENCE<br />RECOMMENDATION</b></section></div><p className="case-thesis">AI CAN INTERPRET THE EVIDENCE.<br />IT CANNOT CHANGE WHAT THE EVIDENCE SAYS.</p></CaseAct>
    <CaseAct chapter number="04" title="VERIFICATION" id="prima-observable"><CaseStatement className="prima-statement-primary">MAKE VERIFICATION<br /><em>OBSERVABLE.</em></CaseStatement><p className="case-body">Most verification experiences collapse everything happening behind the interface into a loading state followed by an answer. I wanted Prima to expose enough of the process to make that answer understandable. The Verify experience follows the transaction through its verification pipeline, from receiving the customer's decentralized identity to evaluating credentials, merchant policy and payment authorization.</p><CaseMediaPair left={{ index: '02', title: 'VERIFY - PIPELINE', caption: 'VERIFY / PIPELINE : Each check resolves in view before the answer is delivered.' }} right={{ index: '03', title: 'IDENTITY VERIFIED / MERCHANT AUTHORIZATION', caption: 'VERIFY / AUTHORIZATION : Identity resolved. Settlement remains a separate merchant decision.' }} /><CaseStatement className="prima-statement-system">VERIFICATION PASSED.<br />THE MERCHANT CAN<br />AUTHORIZE SETTLEMENT.</CaseStatement><p className="case-body">Verification and settlement remain separate decisions. A successful identity verification does not automatically move money.</p><p className="prima-relationship">VERIFICATION SUCCEEDS FIRST.<br />SETTLEMENT STILL REQUIRES<br />MERCHANT AUTHORIZATION.</p></CaseAct>
    <CaseAct chapter number="05" title="REPLAY" id="prima-replay" dark><CaseStatement className="prima-statement-primary">A FAILED PAYMENT<br />WASN'T ENOUGH.<br />I NEEDED TO SHOW<br />WHERE IT FAILED.</CaseStatement><p className="case-body">Instead of showing an operator a generic failure message, Verification Replay reconstructs the verification chronologically and highlights the exact point where the trust chain broke. A transaction can successfully resolve the customer's DID, receive the credential and resolve its issuer before failing during cryptographic proof verification. Settlement is then halted at that exact point.</p><div className="replay-state"><span>DID<br /><b>PASSED</b></span><span>CREDENTIAL<br /><b>PASSED</b></span><span>ISSUER<br /><b>PASSED</b></span><span>CRYPTOGRAPHIC PROOF<br /><b>FAILED</b></span><span>SETTLEMENT<br /><b>HALTED</b></span></div><EditorialNote label="WHY THIS CHANGED">"Failed" explained the outcome. Replay exposes the point of failure.</EditorialNote><CaseMedia index="04" title="VERIFICATION REPLAY" caption="WHAT PASSED: DID, credential and issuer resolved successfully. WHERE IT FAILED: cryptographic proof verification. WHAT HAPPENED NEXT: settlement authorization halted." /><p className="case-pull">AN OPAQUE SYSTEM ERROR<br />BECAME AN INSPECTABLE EVENT.</p><div id="prima-evidence"><CaseStatement className="prima-statement-heading">EVIDENCE FIRST.<br /><em>EXPLANATION SECOND.</em></CaseStatement><CaseMediaPair left={{ index: '05', title: 'VERIFICATION DETAILS' }} right={{ index: '06', title: 'CREDENTIAL TRUST CHAIN' }} /><p className="case-body">Rather than combining everything into a single trust score, Prima separates the signals that describe a transaction: Verification Result, Cryptographic Proof, Credential Status, Issuer Status, Merchant Policy, Investigation Status and Settlement Status. The Trust Chain then shows how those pieces relate to one another.</p></div></CaseAct>
    <CaseAct chapter number="06" title="INVESTIGATION" id="prima-human-control"><div id="prima-investigator"><CaseStatement className="prima-statement-primary">AI EXPLAINS<br />THE EVIDENCE.<br />IT DOESN'T DECIDE<br />THE <em>truth.</em></CaseStatement><p className="case-body">Some failures are deterministic but still difficult for a person to interpret. Instead of replacing the verification engine, the AI Investigator receives its evidence and turns it into an operational explanation: a concise incident analysis, the supporting evidence, probable causes ranked from what is available, and a recommended action.</p><CaseMedia index="07" title="AI INVESTIGATOR - CRYPTOGRAPHIC MISMATCH" caption="AI INVESTIGATOR / MISMATCH : Concise incident analysis above evidence and ranked probable causes." /><p className="prima-definition">AI ANALYSIS CONFIDENCE<br />DESCRIBES PRIMA'S INTERPRETATION,<br />NOT THE VALIDITY OF THE<br />CRYPTOGRAPHIC EVIDENCE.</p></div><CaseStatement className="prima-statement-heading">HUMAN DECISIONS<br /><em>REMAIN VISIBLE.</em></CaseStatement><p className="case-body">AI recommendations don't silently become merchant actions. An operator can escalate an investigation, resolve it or follow the appropriate operational workflow, while Prima maintains the original verification result separately.</p><div className="state-separation"><section><span>FAILED PATH</span><p>VERIFICATION<br /><b>FAILED</b><i>↓</i>INVESTIGATION<br /><b>ESCALATED</b><i>↓</i>SETTLEMENT<br /><b>BLOCKED</b></p></section><section><span>SUCCESSFUL PATH</span><p>VERIFICATION<br /><b>VERIFIED</b><i>↓</i>MERCHANT AUTHORIZATION<i>↓</i>SETTLEMENT<br /><b>CONFIRMED</b></p></section></div><p className="case-thesis">ESCALATING AN INVESTIGATION<br />DOESN'T REWRITE<br />THE VERIFICATION RESULT.</p><CaseMediaPair left={{ index: '11', title: 'AI INVESTIGATOR - ESCALATED', caption: 'AI INVESTIGATOR / ESCALATED : Recommendation surfaced; the verification result stays untouched.' }} right={{ index: '12', title: 'AI INVESTIGATOR - DEGRADED ISSUER / HIGH-VALUE ANOMALY', caption: 'AI INVESTIGATOR / ANOMALY : Interpretation separated from the deterministic result.' }} /><div className="knowledge-comparison" id="prima-uncertainty"><section><span>FAILED</span><h3>Cryptographic proof invalid.</h3><p><b>SYSTEM KNOWLEDGE:</b> Enough evidence exists to reject verification.</p><strong>SETTLEMENT BLOCKED.</strong></section><section><span>INDETERMINATE</span><h3>Issuer service unavailable.</h3><p><b>SYSTEM KNOWLEDGE:</b> Prima cannot currently establish validity.</p><strong>TRANSACTION HELD FOR REVIEW.</strong></section></div><EditorialNote label="IMPORTANT DISTINCTION">Unavailable evidence isn't the same as invalid evidence.</EditorialNote><CaseStatement className="prima-statement-heading">NOT EVERY<br />FAILURE MEANS<br />THE SAME THING.</CaseStatement><p className="case-body">Prima needed to distinguish between invalid evidence and evidence that could not currently be verified. A cryptographic mismatch can produce a deterministic failure and stop settlement. If an issuer's credential-status service is temporarily unavailable, Prima may not have enough information to safely produce the same conclusion, and the transaction becomes Indeterminate rather than being incorrectly classified as fraudulent or invalid.</p></CaseAct>
    <CaseAct chapter number="07" title="OPERATIONS" id="prima-operating-system" dark><CaseStatement className="prima-statement-primary">VERIFICATION<br />WASN'T A SCREEN.<br />IT BECAME AN<br /><em>OPERATING SYSTEM.</em></CaseStatement><p className="case-body">Once individual transactions worked, I zoomed out to the merchant's broader operational problem. A merchant handling thousands of verifications needs more than a Verify button. Operations became the command surface for the system, bringing verification volume, auto-clear rate, blocked transactions, service health, Priority Review and AI-assisted operational interpretation into one place.</p><CaseMedia index="08" title="OPERATIONS - PRIORITY REVIEW" caption="The Priority Review queue surfaces the transactions that need human attention and shows how many unresolved items are waiting. Operators can investigate an individual event immediately or move into the full investigation queue." /><p className="case-body">The AI Operational Summary sits beside deterministic operational signals. It interprets what is happening across the system without replacing the underlying evidence. Alerts surface security, infrastructure and transaction anomalies without treating every unusual event as fraud.</p><CaseMediaPair left={{ index: '09', title: 'ALERTS', caption: 'ALERTS / INBOUND : Security, infrastructure and transaction anomalies separated from routine events.' }} right={{ index: '10', title: 'TRUST POLICIES', caption: 'TRUST POLICIES / MASTER : Active, paused and disabled acceptance rules.' }} /><p className="case-body">Integrations separates settlement networks from verification services, webhooks and API credentials. This keeps Prima's product model independent from any single payment or identity network.</p><CaseMedia index="14" title="INTEGRATIONS" caption="INTEGRATIONS / NETWORKS + SERVICES : Settlement networks separated from verification services, webhooks and API credentials." /><section className="merchant-authority" id="prima-merchant-authority"><CaseStatement className="prima-statement-heading">MERCHANT CONTROL<br />STOPS AT THE MERCHANT.</CaseStatement><p className="case-body">Designing Trust Policies surfaced another important boundary. A merchant using Prima can decide that it no longer accepts credentials from a particular issuer. It cannot revoke that issuer. Likewise, Prima can restrict a DID within the merchant's own environment or add it to a watchlist, but it cannot globally block someone's decentralized identity. That distinction shaped the language and controls throughout the product: <strong>ACTIVE → PAUSED → DISABLED</strong></p><EditorialNote label="AUTHORITY BOUNDARY">Prima controls what this merchant accepts, not the decentralized ecosystem.</EditorialNote><CaseMedia index="13" title="TRUST POLICIES - PAUSED" caption="TRUST POLICIES / PAUSED : A merchant can pause what it accepts. It cannot revoke the issuer's credential." /><p className="case-thesis">PRIMA MANAGES THE MERCHANT'S<br />ACCEPTANCE POLICY.<br />NOT THE DECENTRALIZED<br />ECOSYSTEM ITSELF.</p></section></CaseAct>
    <CaseAct chapter number="08" title="PROTOTYPE" id="prima-prototype"><CaseStatement className="prima-statement-heading">I DESIGNED FOR FAILURE,<br />NOT JUST THE<br /><em>HAPPY PATH.</em></CaseStatement><p className="case-body">A clean transaction is the easiest part of a verification product to design. The more interesting experience begins when something goes wrong. To explore that properly, I created eight deterministic scenarios for the interactive prototype. Each scenario propagates through the relevant parts of Prima, allowing the interface to demonstrate different verification, investigation and settlement outcomes without relying on random prototype behaviour.</p><div className="scenario-matrix" id="prima-scenarios">{[['✓','CLEAN VERIFICATION','SUCCESSFUL VERIFICATION'],['✕','CRYPTOGRAPHIC PROOF MISMATCH','INVALID EVIDENCE'],['✕','REVOKED CREDENTIAL','CREDENTIAL STATUS'],['✕','EXPIRED CREDENTIAL','CREDENTIAL VALIDITY'],['?','DID SERVICE UNAVAILABLE','INFRASTRUCTURE UNCERTAINTY'],['?','ISSUER SERVICE UNAVAILABLE','INFRASTRUCTURE UNCERTAINTY'],['⚠','DUPLICATE PRESENTATION / REPLAY','SECURITY ANOMALY'],['⚠','HIGH-VALUE ANOMALY','BEHAVIOURAL ANOMALY']].map(([state, title, description]) => <div key={title}><b>{state}</b><strong>{title}</strong><small>{description}</small></div>)}</div><EditorialNote label="PROTOTYPE DECISION">I built enough of the system to test behaviour and state relationships, not production infrastructure.</EditorialNote><CaseStatement className="prima-statement-primary">THE SCREENS NEEDED<br />TO BEHAVE LIKE<br /><em>ONE SYSTEM.</em></CaseStatement><p className="case-body">A verification event opened from Operations needed to remain the same event in Verification Timeline. Its investigation needed to contain the same evidence. Escalating that investigation needed to update the investigation state without changing the underlying verification result. Alerts needed to lead back to the correct event. Merchant policy changes needed to persist across the experience. And a successful verification needed to progress from verification to merchant authorization and finally settlement confirmation.</p><div className="connected-system" aria-label="Connected product architecture"><span>OPERATIONS</span><span>VERIFY</span><span>VERIFICATION TIMELINE</span><span>TRUST CHAIN</span><span>VERIFICATION REPLAY</span><span>AI INVESTIGATION</span><span>ALERTS</span><span>TRUST POLICIES</span><span>SETTLEMENT</span></div><p className="case-pull">I BUILT ENOUGH OF PRIMA<br />TO TEST THE PRODUCT LOGIC,<br />NOT JUST THE SCREENS.</p><p className="case-body">Building those relationships exposed inconsistencies that static screens would have hidden. The final Prima prototype is a connected frontend application rather than a production payment system. It simulates the product's core operational behaviour using deterministic scenarios and shared application state.</p><CaseMedia index="15" title="VERIFY - SETTLEMENT CONFIRMED" caption="VERIFY / SETTLEMENT CONFIRMED : Verification → merchant authorization → settlement confirmation. Nothing settles automatically." /><CaseStatement className="prima-statement-heading">DESIGNING THE SAME SYSTEM<br />FOR SMALLER SCREENS.</CaseStatement><p className="case-body">Complex operational interfaces could not simply be compressed onto mobile. For dense desktop experiences such as Verification Timeline, AI Investigator and Integrations, I changed the interaction model into focused list-to-detail flows on smaller screens. A user selects the record they need, enters a focused detail state, and returns through a single clear navigation action.</p><CaseMediaPair left={{ index: '16', title: 'MOBILE VERIFICATION TIMELINE', caption: 'MOBILE / VERIFICATION TIMELINE : Focused list-to-detail navigation on narrower screens.' }} right={{ index: '17', title: 'MOBILE AI INVESTIGATOR', caption: 'MOBILE / AI INVESTIGATOR : A detail state entered from a compact list, with a single clear return.' }} /><section className="prototype-disclosure" id="prima-boundary"><span>M/ PROTOTYPE</span><h3>CONNECTED FRONTEND PROTOTYPE</h3><div><p><b>SIMULATES:</b><br />deterministic verification scenarios<br />shared application state<br />connected operational behaviour</p><p><b>DOES NOT INCLUDE:</b><br />real authentication<br />real DID resolution<br />real VC verification<br />real AI calls<br />real payment settlement<br />real blockchain/network connections<br />production backend infrastructure</p></div><a className="prima-live" href="https://prima-mu-nine.vercel.app/" target="_blank" rel="noreferrer">VIEW LIVE PROTOTYPE ↗</a></section></CaseAct>
    <CaseAct chapter number="09" title="REFLECTION" id="prima-reflection"><div className="section-label">M/ REFLECTION <span>WHAT I LEARNED</span></div><CaseStatement className="prima-statement-primary">EXPLAINABILITY<br />ISN'T THE SAME AS<br /><em>simplification.</em></CaseStatement><p className="case-body">Prima started as an interface for verifying decentralized payments. It became an exploration of something broader: how people make decisions when the systems providing the evidence are too complex to understand at a glance. I initially approached that complexity as something the interface should hide. Designing Verification Replay changed my thinking.</p><p className="case-body">For high-stakes systems, the better experience isn't always to remove complexity. Sometimes it is to reveal the right complexity at the right moment.</p><EditorialNote label="WHAT CHANGED MY THINKING">I used to hide the system. Now the system teaches when it matters.</EditorialNote><p className="case-body">I also learned that designing AI responsibly can mean deliberately reducing its authority. Prima became more believable when AI stopped being the thing that 'verified' transactions and became what it was better suited for: helping humans understand evidence, investigate uncertainty and decide what to do next.</p><p className="case-closing-thesis">RESPONSIBLE AI DESIGN<br />CAN SOMETIMES MEAN<br />DELIBERATELY GIVING AI<br />LESS AUTHORITY.</p></CaseAct>
    <footer className="prima-closing"><div className="section-label">M/ CASE 001 <span>PRIMA</span></div><h2>MAKING MACHINE TRUST<br />UNDERSTANDABLE TO<br /><em>humans.</em></h2><p>A speculative exploration of decentralized payments, explainable verification and human-centered AI.</p><button onClick={onBack}>← MORE WORK</button><span>NEXT CASE<br />NOMI</span></footer>
  </article>
}

function CaseAct({ number, title, id, dark = false, chapter = false, children }: { number: string; title: string; id: string; dark?: boolean; chapter?: boolean; children: React.ReactNode }) { return <section className={`case-act ${dark ? 'case-act-dark' : ''}`} id={id} data-act={number}><div className="case-act-label">{chapter ? <><b>{number}</b><span>/ {title}</span></> : <>ACT {number}<span>{title}</span></>}</div>{children}</section> }
function CaseStatement({ className = '', children }: { className?: string; children: React.ReactNode }) { return <h2 className={`case-statement ${className}`.trim()}>{children}</h2> }
function EditorialNote({ label, children }: { label: string; children: React.ReactNode }) { return <aside className="editorial-note"><span>{label}</span><p>{children}</p></aside> }

function Lab({ onExperimentOpen }: { onExperimentOpen: (slug: string) => void }) { return <section className="lab-page" id="lab"><div className="section-label">M/LAB <span>INDEX</span></div><h1>SMALL THINGS<br />BUILT TO ANSWER<br /><em>interesting questions.</em></h1><p className="lab-intro">A collection of small experiments I use to explore how AI changes the way we design, build and interact with software.</p>{labExperiments.length ? <div className="lab-experiment-index">{labExperiments.map(experiment => <button onClick={() => onExperimentOpen(experiment.slug)} key={experiment.id}><span>M/LAB {experiment.id}</span><h2>{experiment.title}</h2><small>{experiment.status}</small></button>)}</div> : <div className="lab-empty"><span>M/ CURRENT STATE</span><h2>EXPERIMENTS<br />IN PROGRESS.</h2><p>New things will appear here as I build them.</p></div>}</section> }

function LabExperimentPage({ experiment, onBack }: { experiment?: LabExperiment; onBack: () => void }) {
  if (!experiment) return <section className="lab-experiment-empty" id="top"><div className="section-label">M/LAB <span>EXPERIMENT</span></div><h1>EXPERIMENT<br /><em>IN PREPARATION.</em></h1><p>This experiment is not indexed yet.</p><button onClick={onBack}>← BACK TO M/LAB</button></section>
  const Artifact = experiment.Artifact
  return <article className="lab-experiment" id="top"><header><div className="section-label">M/LAB {experiment.id} <span>{experiment.category} / {experiment.year}</span></div><h1>{experiment.title}</h1><p className="lab-summary">{experiment.summary}</p></header><section><div className="section-label">M/ QUESTION <span>01</span></div><h2>{experiment.question}</h2></section><section><div className="section-label">M/ EXPERIMENT <span>02</span></div><p>{experiment.experiment}</p></section><section className="lab-thing"><div className="section-label">M/ THE THING <span>03</span></div>{Artifact ? <Artifact /> : experiment.media ? <div className="lab-artifact"><img src={experiment.media} alt={`${experiment.title} interface`} />{experiment.liveUrl && <a href={experiment.liveUrl} target="_blank" rel="noreferrer">VISIT LIVE EXPERIMENT <span aria-hidden="true">↗</span></a>}</div> : <div className="lab-media-placeholder">MEDIA / ARTIFACT TO BE ADDED</div>}</section><section><div className="section-label">M/ WHAT I LEARNED <span>04</span></div><ul>{experiment.learning.map(item => <li key={item}>{item}</li>)}</ul></section><section><div className="section-label">M/ BUILT WITH <span>05</span></div><p className="lab-tools">{experiment.tools.join(' / ')}</p></section><footer><button onClick={onBack}>BACK TO M/LAB</button></footer></article>
}

function GlobalFooter() { return <footer className="global-footer"><span>M/ CONTACT</span><div><a href={`mailto:${contact.email}`} aria-label={`Email Malik at ${contact.email}`}><Icon name="mail" /> EMAIL</a><SocialLinks /></div></footer> }

function Contact() { return <section className="contact section" id="contact"><div className="section-label">M/ CONTACT <span>05</span></div><h2>HAVE A<br />COMPLICATED<br />PROBLEM?</h2><em>Good.</em><a className="talk" href={`mailto:${contact.email}`} aria-label={`Email Malik at ${contact.email}`}>LET'S TALK <span>↗</span></a><div className="contact-links"><a href={`mailto:${contact.email}`} aria-label={`Email Malik at ${contact.email}`}><Icon name="mail" /> EMAIL</a><SocialLinks /></div><div className="contact-meta"><span>{contact.email}</span><span>LAGOS, NG</span><span>GLOBAL / REMOTE</span><span>AVAILABLE FOR SELECTED COLLABORATIONS</span></div></section> }
createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Analytics />
  </>,
)

