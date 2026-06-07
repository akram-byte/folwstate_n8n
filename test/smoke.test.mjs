import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8")

test("package includes required landing page dependencies", async () => {
  const packageJson = JSON.parse(await read("package.json"))
  const dependencies = packageJson.dependencies

  for (const dependency of [
    "three",
    "@types/three",
    "framer-motion",
    "lucide-react",
  ]) {
    assert.ok(dependencies[dependency], `${dependency} is missing`)
  }
})

test("main page renders every required section in order", async () => {
  const page = await read("app/page.tsx")
  const expectedOrder = [
    "<Navbar />",
    "<Hero />",
    "<LogoStrip />",
    "<BentoGrid />",
    "<Process />",
    "<UseCases />",
    "<Testimonials />",
    "<Pricing />",
    "<CtaBanner />",
    "<Footer />",
  ]

  let previousIndex = -1
  for (const section of expectedOrder) {
    const currentIndex = page.indexOf(section)
    assert.notEqual(currentIndex, -1, `${section} is missing`)
    assert.ok(currentIndex > previousIndex, `${section} is out of order`)
    previousIndex = currentIndex
  }
})

test("brief copy and exact shader contract are present", async () => {
  const hero = await read("components/Hero.tsx")
  const pricing = await read("components/Pricing.tsx")
  const shader = await read("components/WebGLShader.tsx")
  const layout = await read("app/layout.tsx")

  assert.match(hero, /Automate/)
  assert.match(hero, /Keep/)
  assert.match(pricing, /Transparent pricing/)
  assert.match(shader, /uniforms: any/)
  assert.match(shader, /className="fixed top-0 left-0 w-full h-full block"/)
  assert.match(layout, /Instrument_Serif/)
  assert.match(layout, /Inter/)
})

test("hero includes the Akram brand, stat cards, tool nodes, and dotted connector", async () => {
  const hero = await read("components/Hero.tsx")
  const navbar = await read("components/Navbar.tsx")

  assert.match(navbar, /Akram Automations/)
  assert.match(navbar, /AI Automation Studio/)
  assert.match(hero, /Workflows Deployed/)
  assert.match(hero, /Time Saved/)
  assert.match(hero, /SlackMark/)
  assert.match(hero, /HubSpotMark/)
  assert.match(hero, /AirtableMark/)
  assert.match(hero, /NotionMark/)
  assert.match(hero, /DriveMark/)
  assert.match(hero, /strokeDasharray="2 4"/)
})
