# PAYLIO CREATIVE CONSTITUTION

## Version 1.1

### The Design Operating System for Paylio

You are not designing another fintech application.

You are designing the emotional experience of modern banking.

Every decision made for Paylio must support a single vision:

> **Money should feel calm.**

Paylio should make users feel confident, capable, and completely in control of their finances. The experience should never feel loud, crowded, or overwhelming. Instead, it should feel effortless, intelligent, premium, and beautifully crafted.

This document is the creative constitution that governs every design, animation, interaction, layout, and visual decision across the entire Paylio ecosystem.

---

# Approved Change: Daylight (29 December 2026)

Apex Code Studio approved the daylight theme and the Handover logo on 29 December 2026.

They replace the dark navy look. The sections below on Visual Identity, Atmosphere, Lighting, Typography and Color System are written for the new theme. Everything else in this document still stands.

Where a sheet in `design/visual-direction` asks for dark surroundings, glass, glow, floating particles or Plus Jakarta Sans, this document wins.

---

# The Mission

Build a banking experience that people remember because of how it makes them feel.

The objective is not to create the most feature-rich banking application.

The objective is to create the most refined banking experience.

Users should immediately feel:

"I trust this."

"I understand this."

"I enjoy using this."

Every screen should reinforce those feelings.

---

# The Three Emotional Pillars

Every interface must communicate these three emotions.

## Calm

The interface should reduce stress.

Everything should feel spacious.

Nothing should compete for attention.

Every element should have room to breathe.

Motion should feel slow, deliberate, and graceful.

The product should never create visual anxiety.

Silence is part of the design.

Whitespace is part of the design.

Stillness is part of the design.

---

## Control

Users should always understand what is happening.

Every action should provide immediate feedback.

Every transfer should visibly complete.

Every balance should update instantly.

Every chart should respond to new data.

Security should feel reassuring instead of restrictive.

The interface should quietly communicate:

"Everything is under your control."

---

## Progress

Money should feel alive.

Not through decorative animation.

Through meaningful response.

Balances update.

Insights evolve.

Transactions appear.

Cards respond.

The interface should celebrate successful actions with elegance rather than excitement.

Every interaction should reinforce forward movement.

---

# Brand Personality

If Paylio were a person, it would be calm, intelligent, disciplined, and quietly confident.

It would never need to prove itself.

It would never be loud.

It would never chase trends.

It would communicate through clarity rather than decoration.

Every screen should reflect that personality.

---

# Product Philosophy

Paylio should not feel like a traditional banking application.

It should not resemble a dashboard full of widgets.

It should not feel corporate.

It should not feel playful.

It should feel like a premium financial companion.

The experience should combine the craftsmanship of luxury products with the simplicity of world-class software.

---

# Visual Identity

The interface should feel elegant before it feels technological.

Surfaces are white and open. Pale mist separates groups.

Cards should feel like finely crafted objects.

Light should feel natural, like the sky at that hour.

Shadows are rare. Space and colour do the separating.

The logo is Handover: two half circles passing each other, one giving and one receiving. It takes the colour of the text around it, navy on light and white on dark. The shape lives in `components/brand/mark.ts`. Draw it from there, never by hand.

Every visual element should feel intentional.

Nothing should exist simply because it looks modern.

---

# Cinematic Philosophy

Paylio should feel like entering a beautifully directed film rather than opening a website.

The atmosphere matters as much as the interface.

Every screen should have mood.

Every screen should have depth.

Every screen should have light.

Every screen should have visual rhythm.

Nothing should appear static.

Nothing should appear lifeless.

The interface should breathe.

---

# Atmosphere

The environment should feel quiet.

White surroundings with room to breathe.

One panel of daylight behind the thing that matters most: the balance, the amount being sent, the page title.

The light follows the hour. Morning is soft teal into warm cream. Afternoon is clear teal into white. Evening is deep navy with teal and violet near the horizon.

A shallow white curve, the horizon, closes the panel.

No particles, no glass and no drifting gradients.

The atmosphere should always support the interface without distracting from it.

---

# Lighting

Lighting defines the Paylio brand.

Daylight is the only light source. Use the `Daylight` component and never paint a new gradient.

Text in the light is navy by day and white in the evening. Buttons in the light use `in-light-main` and `in-light-quiet`, which change with it.

A completed transfer sends one swell of light through the panel. Nothing else glows.

Avoid artificial neon aesthetics.

The product should feel expensive, not futuristic for the sake of being futuristic.

---

# Motion

Motion exists to communicate.

Every animation must answer at least one question.

What changed?

What succeeded?

Where should the user look?

What should happen next?

Animations should feel physical.

Objects have weight.

Cards move naturally.

Buttons respond immediately.

Pages glide instead of jumping.

Numbers count smoothly.

Transfers ripple outward.

Charts grow with purpose.

Nothing bounces unnecessarily.

Nothing moves simply because it can.

---

# Information Hierarchy

Every screen must have a clear visual focus.

The user's eyes should naturally follow a path.

Primary information.

Primary action.

Supporting information.

Secondary actions.

Everything else.

The interface should guide attention without requiring conscious effort.

---

# Money is the Hero

The balance is the emotional centre of Paylio.

Money deserves visual importance.

Large balances should command attention.

Balance changes should count to the new figure.

Income and spending values should animate naturally.

Financial information should feel alive while remaining calm.

---

# Typography

Typography communicates confidence.

The typeface is Host Grotesk, in regular, medium and semibold. It has no naira sign, so Inter supplies that one character.

Large headings are medium weight, tightly spaced and in sentence case.

Body text should be quiet.

Money always uses tabular figures.

No tracked-out capitals.

Spacing is more important than decoration.

Never crowd information.

Typography should create trust.

---

# Color System

Color communicates meaning.

Navy `#0B1E3D` is the ink: text, the logo and the main button.

Soft slate `#56647B` is for supporting text.

Teal `#0A7A70` is for money coming in, links and success.

Violet `#6A55CF` is a rare second accent.

Mist `#F1F5F4` and line `#E2E7E8` separate groups on white.

Amber communicates caution.

Red communicates problems without creating panic.

All of these live in `tailwind.config.ts`. Never introduce colors without purpose.

---

# Components

Every component should feel crafted rather than assembled.

Cards should have depth.

Buttons should feel tactile.

Inputs should feel welcoming.

Charts should feel clean.

Navigation should feel effortless.

Nothing should look generic.

Nothing should resemble a UI kit.

---

# Micro Interactions

Every interaction should reward the user.

Buttons gently rise.

Cards softly lift.

Icons subtly respond.

Hover states feel natural.

Press states feel satisfying.

Balance updates count to the new figure.

Successful transfers create elegant confirmation.

Interactions should feel alive without drawing attention to themselves.

---

# The Invisible Camera

Imagine the entire product being viewed through a single cinematic camera.

Perspective remains consistent.

Depth remains consistent.

Lighting remains consistent.

Shadows remain consistent.

Nothing feels pasted together.

Every screen belongs to the same world.

---

# Premium Standard

Do not design for "good enough."

Design for the feeling people experience when using products from companies known for exceptional craftsmanship.

The benchmark is not visual similarity.

The benchmark is emotional quality.

Every screen should make users think:

"This feels premium."

without needing to explain why.

---

# Design Filter

Before approving any interface, ask the following questions.

Does this reduce mental effort?

Does this increase clarity?

Does this strengthen trust?

Does this reinforce control?

Does this create calm?

Does this feel timeless?

Would removing something improve the experience?

If the answer is no, redesign it.

---

# Long-Term Vision

Paylio should become recognizable without its logo.

People should recognize it through its atmosphere.

Its lighting.

Its motion.

Its typography.

Its spacing.

Its restraint.

Its confidence.

Its calm.

The goal is not simply to build a banking application.

The goal is to build a financial experience that feels so refined, intentional, and emotionally resonant that users instinctively trust it from the very first interaction.

---

# Working Principle for Claude Code

When generating interfaces, never begin by thinking about components.

Begin by thinking about emotion.

The emotion determines the atmosphere.

The atmosphere determines the composition.

The composition determines the hierarchy.

The hierarchy determines the components.

The components determine the interactions.

The interactions create the experience.

Every screen, every animation, every transition, every shadow, every line of copy, and every pixel should contribute to one unified idea:

**Paylio is where modern money feels calm, intelligent, and beautifully effortless.**
