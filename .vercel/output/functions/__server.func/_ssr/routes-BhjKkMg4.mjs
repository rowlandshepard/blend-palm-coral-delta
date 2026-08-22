import { i as __toESM } from "../_runtime.mjs";
import { L as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Layers, c as Check, i as RotateCcw, l as BookOpen, n as Trash2, o as ChevronRight, r as Shuffle, s as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as katex } from "../_libs/katex.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BhjKkMg4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SUBJECTS = [
	{
		id: "chem",
		label: "General Chemistry",
		blurb: "Thermo, acids, electrochem, solutions"
	},
	{
		id: "physics",
		label: "Physics",
		blurb: "Mechanics, fluids, E&M, waves, optics"
	},
	{
		id: "biochem",
		label: "Biochemistry",
		blurb: "Enzyme kinetics and absorbance"
	},
	{
		id: "constants",
		label: "Constants",
		blurb: "What AAMC gives — and what it does not"
	}
];
var YIELDS = [
	{
		id: "high",
		label: "High-yield"
	},
	{
		id: "mid",
		label: "Mid-yield"
	},
	{
		id: "low",
		label: "Low-yield"
	},
	{
		id: "conceptual",
		label: "Conceptual"
	},
	{
		id: "rare",
		label: "Rarely tested"
	}
];
var CARDS = [
	{
		id: "chem-kelvin",
		subject: "chem",
		yield: "high",
		name: "Kelvin temperature",
		prompt: "Convert Celsius to Kelvin. Almost every MCAT equation uses K.",
		latex: "K = {}^{\\circ}\\!C + 273.15",
		variables: [{
			symbol: "K",
			meaning: "temperature in kelvin"
		}, {
			symbol: "°C",
			meaning: "temperature in Celsius"
		}]
	},
	{
		id: "chem-calorimetry",
		subject: "chem",
		yield: "high",
		name: "Calorimetry (heat)",
		prompt: "Heat absorbed or released by a substance changing temperature.",
		latex: "Q = mc\\Delta T",
		variables: [
			{
				symbol: "Q",
				meaning: "heat"
			},
			{
				symbol: "m",
				meaning: "mass"
			},
			{
				symbol: "c",
				meaning: "specific heat"
			},
			{
				symbol: "\\Delta T",
				meaning: "change in temperature"
			}
		]
	},
	{
		id: "chem-enthalpy-formation",
		subject: "chem",
		yield: "high",
		name: "Enthalpy of reaction (formation)",
		prompt: "Standard enthalpy of reaction from heats of formation.",
		latex: "\\Delta H^{\\circ}_{\\mathrm{rxn}} = \\Delta H^{\\circ}_{\\mathrm{products}} - \\Delta H^{\\circ}_{\\mathrm{reactants}}",
		variables: [{
			symbol: "\\Delta H^{\\circ}_{rxn}",
			meaning: "standard enthalpy of reaction"
		}]
	},
	{
		id: "chem-bond-enthalpy",
		subject: "chem",
		yield: "high",
		name: "Enthalpy of reaction (bonds)",
		prompt: "The rare exception: bonds broken minus bonds formed.",
		latex: "\\Delta H_{\\mathrm{rxn}} = \\Delta H_{\\mathrm{broken}} - \\Delta H_{\\mathrm{formed}}",
		variables: [{
			symbol: "\\Delta H_{broken}",
			meaning: "bond enthalpies of bonds broken"
		}, {
			symbol: "\\Delta H_{formed}",
			meaning: "bond enthalpies of bonds formed"
		}],
		note: "Energy is spent to break bonds and released when bonds form."
	},
	{
		id: "chem-gibbs",
		subject: "chem",
		yield: "high",
		name: "Gibbs free energy",
		prompt: "Spontaneity from enthalpy, entropy, and temperature.",
		latex: "\\Delta G = \\Delta H - T\\Delta S",
		variables: [
			{
				symbol: "\\Delta G",
				meaning: "change in Gibbs free energy"
			},
			{
				symbol: "\\Delta H",
				meaning: "change in enthalpy"
			},
			{
				symbol: "T",
				meaning: "absolute temperature (K)"
			},
			{
				symbol: "\\Delta S",
				meaning: "change in entropy"
			}
		]
	},
	{
		id: "chem-gibbs-formation",
		subject: "chem",
		yield: "high",
		name: "Gibbs free energy of a reaction",
		prompt: "Standard free-energy change from tabulated ΔG°f values.",
		latex: "\\Delta G^{\\circ}_{\\mathrm{rxn}} = \\Delta G^{\\circ}_{\\mathrm{products}} - \\Delta G^{\\circ}_{\\mathrm{reactants}}",
		variables: [{
			symbol: "\\Delta G^{\\circ}_{rxn}",
			meaning: "standard free-energy change"
		}]
	},
	{
		id: "chem-titration",
		subject: "chem",
		yield: "high",
		name: "Equivalence point of a titration",
		prompt: "Equivalents of acid equal equivalents of base.",
		latex: "a M_a V_a = b M_b V_b",
		variables: [
			{
				symbol: "a, b",
				meaning: "dissociable H⁺ or OH⁻ per formula unit"
			},
			{
				symbol: "M",
				meaning: "molarity"
			},
			{
				symbol: "V",
				meaning: "volume"
			}
		]
	},
	{
		id: "chem-molarity",
		subject: "chem",
		yield: "high",
		name: "Molarity",
		prompt: "Concentration of a solution.",
		latex: "M = \\frac{\\text{moles of solute}}{\\text{liters of solution}}",
		variables: [{
			symbol: "M",
			meaning: "molarity (mol/L)"
		}]
	},
	{
		id: "chem-kw",
		subject: "chem",
		yield: "high",
		name: "Ionization constant of water",
		prompt: "Autoionization of water at 25 °C.",
		latex: "K_w = [\\mathrm{H_3O^+}][\\mathrm{OH^-}] = 1.0 \\times 10^{-14}",
		variables: [{
			symbol: "K_w",
			meaning: "ion-product constant of water"
		}],
		note: "At 25 °C only. Neutral pH shifts if temperature changes."
	},
	{
		id: "chem-ph",
		subject: "chem",
		yield: "high",
		name: "pH",
		prompt: "Define pH from hydronium concentration.",
		latex: "\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]",
		variables: [{
			symbol: "[H₃O⁺]",
			meaning: "hydronium concentration (M)"
		}]
	},
	{
		id: "chem-poh",
		subject: "chem",
		yield: "high",
		name: "pOH",
		prompt: "Define pOH from hydroxide concentration.",
		latex: "\\mathrm{pOH} = -\\log[\\mathrm{OH^-}]",
		variables: [{
			symbol: "[OH⁻]",
			meaning: "hydroxide concentration (M)"
		}],
		note: "pH + pOH = 14 at 25 °C."
	},
	{
		id: "chem-hh",
		subject: "chem",
		yield: "high",
		name: "Henderson–Hasselbalch",
		prompt: "pH of a buffer.",
		latex: "\\mathrm{pH} = \\mathrm{p}K_a + \\log\\frac{[A^-]}{[HA]}",
		variables: [
			{
				symbol: "pK_a",
				meaning: "acid dissociation constant (as p)"
			},
			{
				symbol: "[HA]",
				meaning: "weak acid concentration"
			},
			{
				symbol: "[A⁻]",
				meaning: "conjugate base concentration"
			}
		]
	},
	{
		id: "chem-ecell",
		subject: "chem",
		yield: "high",
		name: "Standard cell potential",
		prompt: "Galvanic cells use the higher reduction potential at the cathode.",
		latex: "E^{\\circ}_{\\mathrm{cell}} = E^{\\circ}_{\\mathrm{cathode}} - E^{\\circ}_{\\mathrm{anode}}",
		variables: [{
			symbol: "E°_cell",
			meaning: "standard cell potential"
		}],
		note: "Electrolytic cells are non-spontaneous (E°_cell < 0)."
	},
	{
		id: "chem-gibbs-cell",
		subject: "chem",
		yield: "high",
		name: "Gibbs energy of an electrochemical cell",
		prompt: "Relate ΔG° to the standard cell potential.",
		latex: "\\Delta G^{\\circ} = -n F E^{\\circ}_{\\mathrm{cell}}",
		variables: [
			{
				symbol: "n",
				meaning: "moles of electrons transferred"
			},
			{
				symbol: "F",
				meaning: "Faraday’s constant"
			},
			{
				symbol: "E°_cell",
				meaning: "standard cell potential"
			}
		]
	},
	{
		id: "chem-dalton",
		subject: "chem",
		yield: "mid",
		name: "Dalton’s law of partial pressure",
		prompt: "Partial pressure of a gas in a mixture.",
		latex: "P_{\\mathrm{gas}} = X_{\\mathrm{gas}} P_{\\mathrm{total}}",
		variables: [{
			symbol: "X_gas",
			meaning: "mole fraction of the gas"
		}, {
			symbol: "P_total",
			meaning: "total pressure"
		}]
	},
	{
		id: "chem-percent-yield",
		subject: "chem",
		yield: "mid",
		name: "Percent yield",
		prompt: "How much product you actually recovered.",
		latex: "\\%\\ \\mathrm{yield} = \\frac{\\text{actual mass}}{\\text{theoretical mass}} \\times 100\\%",
		variables: [{
			symbol: "actual",
			meaning: "mass obtained experimentally"
		}, {
			symbol: "theoretical",
			meaning: "mass predicted by stoichiometry"
		}]
	},
	{
		id: "chem-molality",
		subject: "chem",
		yield: "low",
		name: "Molality",
		prompt: "Moles of solute per kilogram of solvent.",
		latex: "m = \\frac{\\text{moles of solute}}{\\text{kg of solvent}}",
		variables: [{
			symbol: "m",
			meaning: "molality (mol/kg)"
		}],
		note: "Molality ≈ molarity when the solvent is water (1 L ≈ 1 kg)."
	},
	{
		id: "chem-formal-charge",
		subject: "chem",
		yield: "low",
		name: "Formal charge",
		prompt: "Assign electrons in a Lewis structure.",
		latex: "\\mathrm{FC} = VE - \\tfrac12 BE - LPE",
		variables: [
			{
				symbol: "VE",
				meaning: "valence electrons on the free atom"
			},
			{
				symbol: "BE",
				meaning: "bonding electrons"
			},
			{
				symbol: "LPE",
				meaning: "lone-pair electrons"
			}
		]
	},
	{
		id: "chem-arrhenius",
		subject: "chem",
		yield: "conceptual",
		name: "Arrhenius equation",
		prompt: "How rate constants depend on temperature and activation energy.",
		latex: "k = A e^{-E_a / RT}",
		variables: [
			{
				symbol: "k",
				meaning: "rate constant"
			},
			{
				symbol: "A",
				meaning: "frequency factor"
			},
			{
				symbol: "E_a",
				meaning: "activation energy"
			},
			{
				symbol: "R",
				meaning: "gas constant"
			},
			{
				symbol: "T",
				meaning: "temperature (K)"
			}
		]
	},
	{
		id: "chem-bpe",
		subject: "chem",
		yield: "conceptual",
		name: "Boiling-point elevation",
		prompt: "Colligative rise in boiling point.",
		latex: "\\Delta T_b = i K_b m",
		variables: [
			{
				symbol: "i",
				meaning: "van ’t Hoff factor"
			},
			{
				symbol: "K_b",
				meaning: "boiling-point elevation constant"
			},
			{
				symbol: "m",
				meaning: "molality"
			}
		]
	},
	{
		id: "chem-fpd",
		subject: "chem",
		yield: "conceptual",
		name: "Freezing-point depression",
		prompt: "Colligative drop in freezing point.",
		latex: "\\Delta T_f = i K_f m",
		variables: [
			{
				symbol: "i",
				meaning: "van ’t Hoff factor"
			},
			{
				symbol: "K_f",
				meaning: "freezing-point depression constant"
			},
			{
				symbol: "m",
				meaning: "molality"
			}
		]
	},
	{
		id: "chem-osmotic",
		subject: "chem",
		yield: "conceptual",
		name: "Osmotic pressure",
		prompt: "Colligative pressure of a solution.",
		latex: "\\Pi = i M R T",
		variables: [
			{
				symbol: "\\Pi",
				meaning: "osmotic pressure"
			},
			{
				symbol: "i",
				meaning: "van ’t Hoff factor"
			},
			{
				symbol: "M",
				meaning: "molarity"
			}
		]
	},
	{
		id: "chem-gibbs-q",
		subject: "chem",
		yield: "conceptual",
		name: "Gibbs energy (not at equilibrium)",
		prompt: "Free energy under nonstandard conditions.",
		latex: "\\Delta G_{\\mathrm{rxn}} = \\Delta G^{\\circ}_{\\mathrm{rxn}} + RT \\ln Q",
		variables: [{
			symbol: "Q",
			meaning: "reaction quotient"
		}]
	},
	{
		id: "chem-gibbs-keq",
		subject: "chem",
		yield: "conceptual",
		name: "Gibbs energy at equilibrium",
		prompt: "Relate ΔG° to the equilibrium constant.",
		latex: "\\Delta G^{\\circ}_{\\mathrm{rxn}} = -RT \\ln K_{eq}",
		variables: [{
			symbol: "K_{eq}",
			meaning: "equilibrium constant"
		}]
	},
	{
		id: "chem-boyle",
		subject: "chem",
		yield: "conceptual",
		name: "Boyle’s law",
		prompt: "Pressure–volume at constant n and T.",
		latex: "PV = \\text{constant}",
		variables: [{
			symbol: "P",
			meaning: "pressure"
		}, {
			symbol: "V",
			meaning: "volume"
		}]
	},
	{
		id: "chem-charles",
		subject: "chem",
		yield: "conceptual",
		name: "Charles’s law",
		prompt: "Volume–temperature at constant n and P.",
		latex: "\\frac{V}{T} = \\text{constant}",
		variables: [{
			symbol: "V",
			meaning: "volume"
		}, {
			symbol: "T",
			meaning: "temperature (K)"
		}]
	},
	{
		id: "chem-gaylussac",
		subject: "chem",
		yield: "conceptual",
		name: "Gay-Lussac’s law",
		prompt: "Pressure–temperature at constant n and V.",
		latex: "\\frac{P}{T} = \\text{constant}",
		variables: [{
			symbol: "P",
			meaning: "pressure"
		}, {
			symbol: "T",
			meaning: "temperature (K)"
		}]
	},
	{
		id: "chem-vdw",
		subject: "chem",
		yield: "rare",
		name: "van der Waals equation",
		prompt: "Real-gas correction to the ideal gas law.",
		latex: "\\left(P + \\frac{an^{2}}{V^{2}}\\right)(V - nb) = nRT",
		variables: [{
			symbol: "a",
			meaning: "attractive-forces factor"
		}, {
			symbol: "b",
			meaning: "finite-volume factor"
		}]
	},
	{
		id: "chem-nernst",
		subject: "chem",
		yield: "rare",
		name: "Nernst equation",
		prompt: "Cell potential away from standard conditions.",
		latex: "E_{\\mathrm{cell}} = E^{\\circ}_{\\mathrm{cell}} - \\frac{RT}{nF}\\ln Q",
		variables: [{
			symbol: "Q",
			meaning: "reaction quotient"
		}, {
			symbol: "n",
			meaning: "moles of electrons"
		}],
		note: "At 25 °C: E = E° − (0.059/n) log Q."
	},
	{
		id: "chem-electroplate",
		subject: "chem",
		yield: "rare",
		name: "Electroplating (Faraday)",
		prompt: "Charge passed during electrolysis.",
		latex: "n F = I t",
		variables: [
			{
				symbol: "n",
				meaning: "moles of electrons"
			},
			{
				symbol: "I",
				meaning: "current (A)"
			},
			{
				symbol: "t",
				meaning: "time (s)"
			}
		]
	},
	{
		id: "chem-rotation",
		subject: "chem",
		yield: "rare",
		name: "Specific rotation",
		prompt: "Optical rotation of a chiral sample.",
		latex: "[\\alpha] = \\frac{\\alpha}{c\\,\\ell}",
		variables: [
			{
				symbol: "\\alpha",
				meaning: "observed rotation"
			},
			{
				symbol: "c",
				meaning: "concentration"
			},
			{
				symbol: "\\ell",
				meaning: "path length of the polarimeter tube"
			}
		]
	},
	{
		id: "phy-kin1",
		subject: "physics",
		yield: "high",
		name: "Kinematic equation (no a)",
		prompt: "Displacement when acceleration is missing.",
		latex: "\\Delta x = \\tfrac12 (v_i + v_f) t",
		variables: [
			{
				symbol: "\\Delta x",
				meaning: "displacement"
			},
			{
				symbol: "v_i, v_f",
				meaning: "initial and final velocity"
			},
			{
				symbol: "t",
				meaning: "time"
			}
		]
	},
	{
		id: "phy-kin2",
		subject: "physics",
		yield: "high",
		name: "Kinematic equation (no Δx)",
		prompt: "Final velocity when displacement is missing.",
		latex: "v_f = v_i + at",
		variables: [{
			symbol: "a",
			meaning: "acceleration"
		}, {
			symbol: "t",
			meaning: "time"
		}]
	},
	{
		id: "phy-kin3",
		subject: "physics",
		yield: "high",
		name: "Kinematic equation (no v_f)",
		prompt: "Displacement when final velocity is missing.",
		latex: "\\Delta x = v_i t + \\tfrac12 a t^{2}",
		variables: [{
			symbol: "a",
			meaning: "acceleration"
		}, {
			symbol: "\\Delta x",
			meaning: "displacement"
		}]
	},
	{
		id: "phy-kin4",
		subject: "physics",
		yield: "high",
		name: "Kinematic equation (no t)",
		prompt: "Velocities when time is missing.",
		latex: "v_f^{2} = v_i^{2} + 2a\\Delta x",
		variables: [{
			symbol: "a",
			meaning: "acceleration"
		}, {
			symbol: "\\Delta x",
			meaning: "displacement"
		}]
	},
	{
		id: "phy-n2",
		subject: "physics",
		yield: "high",
		name: "Newton’s second law",
		prompt: "Net force on an object.",
		latex: "F_{\\mathrm{net}} = ma",
		variables: [{
			symbol: "m",
			meaning: "mass"
		}, {
			symbol: "a",
			meaning: "acceleration"
		}]
	},
	{
		id: "phy-static-f",
		subject: "physics",
		yield: "high",
		name: "Static friction (maximum)",
		prompt: "The most static friction can be before slipping.",
		latex: "F_{s,\\max} = \\mu_s N",
		variables: [{
			symbol: "\\mu_s",
			meaning: "coefficient of static friction"
		}, {
			symbol: "N",
			meaning: "normal force"
		}]
	},
	{
		id: "phy-kinetic-f",
		subject: "physics",
		yield: "high",
		name: "Kinetic friction",
		prompt: "Friction while sliding.",
		latex: "F_k = \\mu_k N",
		variables: [{
			symbol: "\\mu_k",
			meaning: "coefficient of kinetic friction"
		}, {
			symbol: "N",
			meaning: "normal force"
		}]
	},
	{
		id: "phy-work",
		subject: "physics",
		yield: "high",
		name: "Work",
		prompt: "Work done by a constant force. Cosine is 1 if force is along the motion.",
		latex: "W = F d \\cos\\theta",
		variables: [
			{
				symbol: "F",
				meaning: "applied force"
			},
			{
				symbol: "d",
				meaning: "displacement"
			},
			{
				symbol: "\\theta",
				meaning: "angle between force and displacement"
			}
		]
	},
	{
		id: "phy-power",
		subject: "physics",
		yield: "high",
		name: "Power",
		prompt: "Rate of doing work.",
		latex: "P = \\frac{W}{\\Delta t}",
		variables: [{
			symbol: "W",
			meaning: "work or change in energy"
		}, {
			symbol: "\\Delta t",
			meaning: "time interval"
		}]
	},
	{
		id: "phy-ke",
		subject: "physics",
		yield: "high",
		name: "Kinetic energy",
		prompt: "Energy of motion.",
		latex: "KE = \\tfrac12 m v^{2}",
		variables: [{
			symbol: "m",
			meaning: "mass"
		}, {
			symbol: "v",
			meaning: "speed"
		}]
	},
	{
		id: "phy-pe",
		subject: "physics",
		yield: "high",
		name: "Gravitational potential energy",
		prompt: "Near Earth’s surface.",
		latex: "PE = mgh",
		variables: [{
			symbol: "g",
			meaning: "acceleration due to gravity"
		}, {
			symbol: "h",
			meaning: "height above a reference"
		}]
	},
	{
		id: "phy-cons-e",
		subject: "physics",
		yield: "high",
		name: "Conservation of mechanical energy",
		prompt: "No nonconservative work.",
		latex: "KE_i + PE_i = KE_f + PE_f",
		variables: [{
			symbol: "KE",
			meaning: "kinetic energy"
		}, {
			symbol: "PE",
			meaning: "potential energy"
		}]
	},
	{
		id: "phy-work-energy",
		subject: "physics",
		yield: "high",
		name: "Work–energy theorem",
		prompt: "Net work equals change in kinetic energy.",
		latex: "W = \\Delta KE = KE_f - KE_i",
		variables: [{
			symbol: "W",
			meaning: "net work"
		}]
	},
	{
		id: "phy-pv-work",
		subject: "physics",
		yield: "high",
		name: "Pressure–volume work",
		prompt: "Work from a P–V curve (area under the path).",
		latex: "W = P\\Delta V",
		variables: [{
			symbol: "P",
			meaning: "pressure"
		}, {
			symbol: "\\Delta V",
			meaning: "change in volume"
		}]
	},
	{
		id: "phy-first-law",
		subject: "physics",
		yield: "high",
		name: "First law of thermodynamics",
		prompt: "Track the system: Q in, W by the system.",
		latex: "\\Delta U = Q - W",
		variables: [
			{
				symbol: "\\Delta U",
				meaning: "change in internal energy of the system"
			},
			{
				symbol: "Q",
				meaning: "heat entering the system"
			},
			{
				symbol: "W",
				meaning: "work done by the system"
			}
		]
	},
	{
		id: "phy-ideal-gas",
		subject: "physics",
		yield: "high",
		name: "Ideal gas law",
		prompt: "State equation for an ideal gas.",
		latex: "PV = nRT",
		variables: [{
			symbol: "n",
			meaning: "moles of gas"
		}, {
			symbol: "R",
			meaning: "ideal gas constant"
		}]
	},
	{
		id: "phy-density",
		subject: "physics",
		yield: "high",
		name: "Density",
		prompt: "Mass per volume.",
		latex: "\\rho = \\frac{m}{V}",
		variables: [{
			symbol: "\\rho",
			meaning: "density"
		}]
	},
	{
		id: "phy-sg",
		subject: "physics",
		yield: "high",
		name: "Specific gravity",
		prompt: "Density relative to water.",
		latex: "\\mathrm{SG} = \\frac{\\rho}{\\rho_{\\mathrm{water}}}",
		variables: [{
			symbol: "\\rho_{water}",
			meaning: "density of water"
		}]
	},
	{
		id: "phy-pressure",
		subject: "physics",
		yield: "high",
		name: "Pressure",
		prompt: "Force per unit area.",
		latex: "P = \\frac{F}{A}",
		variables: [{
			symbol: "F",
			meaning: "force"
		}, {
			symbol: "A",
			meaning: "area"
		}]
	},
	{
		id: "phy-hydro",
		subject: "physics",
		yield: "high",
		name: "Hydrostatic (gauge) pressure",
		prompt: "Pressure due to a fluid column.",
		latex: "P_{\\mathrm{gauge}} = \\rho g h",
		variables: [{
			symbol: "\\rho",
			meaning: "fluid density"
		}, {
			symbol: "h",
			meaning: "depth"
		}]
	},
	{
		id: "phy-abs-p",
		subject: "physics",
		yield: "high",
		name: "Absolute pressure",
		prompt: "Gauge plus atmosphere.",
		latex: "P_{\\mathrm{abs}} = P_{\\mathrm{atm}} + \\rho g h",
		variables: [{
			symbol: "P_atm",
			meaning: "atmospheric pressure"
		}]
	},
	{
		id: "phy-submerged",
		subject: "physics",
		yield: "high",
		name: "Fraction submerged",
		prompt: "Floating object: how much of it sits under the surface.",
		latex: "\\%\\ \\mathrm{submerged} = \\frac{\\rho_{\\mathrm{object}}}{\\rho_{\\mathrm{liquid}}} \\times 100",
		variables: [{
			symbol: "\\rho_object",
			meaning: "density of the object"
		}, {
			symbol: "\\rho_liquid",
			meaning: "density of the liquid"
		}]
	},
	{
		id: "phy-buoyant",
		subject: "physics",
		yield: "high",
		name: "Buoyant force",
		prompt: "Archimedes: weight of displaced fluid.",
		latex: "F_b = \\rho V g",
		variables: [{
			symbol: "\\rho",
			meaning: "density of the fluid"
		}, {
			symbol: "V",
			meaning: "volume of fluid displaced"
		}]
	},
	{
		id: "phy-pascal-p",
		subject: "physics",
		yield: "high",
		name: "Pascal’s law (pressure)",
		prompt: "A confined fluid transmits pressure undiminished.",
		latex: "\\frac{F_1}{A_1} = \\frac{F_2}{A_2}",
		variables: [{
			symbol: "F",
			meaning: "force"
		}, {
			symbol: "A",
			meaning: "area"
		}]
	},
	{
		id: "phy-pascal-w",
		subject: "physics",
		yield: "high",
		name: "Pascal’s law (work)",
		prompt: "Hydraulic work is conserved (ideal).",
		latex: "F_1 d_1 = F_2 d_2",
		variables: [{
			symbol: "d",
			meaning: "displacement of each piston"
		}]
	},
	{
		id: "phy-bernoulli",
		subject: "physics",
		yield: "high",
		name: "Bernoulli’s equation",
		prompt: "Energy along a streamline (incompressible, inviscid).",
		latex: "P + \\tfrac12 \\rho v^{2} + \\rho g h = \\text{constant}",
		variables: [
			{
				symbol: "P",
				meaning: "static pressure"
			},
			{
				symbol: "v",
				meaning: "flow speed"
			},
			{
				symbol: "h",
				meaning: "height"
			}
		]
	},
	{
		id: "phy-continuity",
		subject: "physics",
		yield: "high",
		name: "Continuity equation",
		prompt: "Volume flow rate is constant for incompressible flow.",
		latex: "v_1 A_1 = v_2 A_2",
		variables: [{
			symbol: "v",
			meaning: "speed"
		}, {
			symbol: "A",
			meaning: "cross-sectional area"
		}]
	},
	{
		id: "phy-resistance",
		subject: "physics",
		yield: "high",
		name: "Resistance of a wire",
		prompt: "Resistivity form of resistance.",
		latex: "R = \\frac{\\rho L}{A}",
		variables: [
			{
				symbol: "\\rho",
				meaning: "resistivity"
			},
			{
				symbol: "L",
				meaning: "length"
			},
			{
				symbol: "A",
				meaning: "cross-sectional area"
			}
		]
	},
	{
		id: "phy-conductance",
		subject: "physics",
		yield: "high",
		name: "Conductance",
		prompt: "Inverse of resistance.",
		latex: "G = \\frac{\\sigma A}{L}",
		variables: [{
			symbol: "\\sigma",
			meaning: "conductivity (= 1/ρ)"
		}]
	},
	{
		id: "phy-coulomb",
		subject: "physics",
		yield: "high",
		name: "Coulomb’s law",
		prompt: "Electrostatic force between two point charges. Parent of all E-field equations.",
		latex: "F = k \\frac{q_1 q_2}{r^{2}}",
		variables: [
			{
				symbol: "k",
				meaning: "Coulomb’s constant"
			},
			{
				symbol: "q",
				meaning: "charge"
			},
			{
				symbol: "r",
				meaning: "separation"
			}
		]
	},
	{
		id: "phy-efield",
		subject: "physics",
		yield: "high",
		name: "Electric field",
		prompt: "Force per unit charge.",
		latex: "E = \\frac{F}{q} = k \\frac{Q}{r^{2}}",
		variables: [{
			symbol: "Q",
			meaning: "source charge"
		}, {
			symbol: "q",
			meaning: "test charge"
		}]
	},
	{
		id: "phy-uelec",
		subject: "physics",
		yield: "high",
		name: "Electric potential energy",
		prompt: "Work to assemble two charges (force × distance, one r cancels).",
		latex: "U = k \\frac{Qq}{r}",
		variables: [{
			symbol: "U",
			meaning: "electric potential energy"
		}]
	},
	{
		id: "phy-voltage",
		subject: "physics",
		yield: "high",
		name: "Electric potential (voltage)",
		prompt: "Energy per unit charge.",
		latex: "V = \\frac{U}{q} = k \\frac{Q}{r}",
		variables: [{
			symbol: "V",
			meaning: "electric potential"
		}]
	},
	{
		id: "phy-ohm",
		subject: "physics",
		yield: "high",
		name: "Ohm’s law",
		prompt: "Voltage, current, and resistance.",
		latex: "V = IR",
		variables: [{
			symbol: "I",
			meaning: "current"
		}, {
			symbol: "R",
			meaning: "resistance"
		}]
	},
	{
		id: "phy-circuit-p",
		subject: "physics",
		yield: "high",
		name: "Electric power",
		prompt: "Remember one form; derive the others.",
		latex: "P = IV = I^{2}R = \\frac{V^{2}}{R}",
		variables: [{
			symbol: "P",
			meaning: "power"
		}]
	},
	{
		id: "phy-series-i",
		subject: "physics",
		yield: "high",
		name: "Current in series",
		prompt: "One path: current is the same everywhere.",
		latex: "I_{\\mathrm{total}} = I_1 = I_2 = \\cdots = I_n",
		variables: [{
			symbol: "I",
			meaning: "current"
		}]
	},
	{
		id: "phy-series-v",
		subject: "physics",
		yield: "high",
		name: "Voltage in series",
		prompt: "Voltages add.",
		latex: "V_{\\mathrm{source}} = V_1 + V_2 + \\cdots + V_n",
		variables: [{
			symbol: "V",
			meaning: "voltage drop"
		}]
	},
	{
		id: "phy-series-r",
		subject: "physics",
		yield: "high",
		name: "Resistance in series",
		prompt: "Resistances add.",
		latex: "R_{\\mathrm{total}} = R_1 + R_2 + \\cdots + R_n",
		variables: [{
			symbol: "R",
			meaning: "resistance"
		}]
	},
	{
		id: "phy-par-i",
		subject: "physics",
		yield: "high",
		name: "Current in parallel",
		prompt: "Currents add.",
		latex: "I_{\\mathrm{total}} = I_1 + I_2 + \\cdots + I_n",
		variables: [{
			symbol: "I",
			meaning: "branch current"
		}]
	},
	{
		id: "phy-par-v",
		subject: "physics",
		yield: "high",
		name: "Voltage in parallel",
		prompt: "Each branch sees the same voltage.",
		latex: "V_{\\mathrm{total}} = V_1 = V_2 = \\cdots = V_n",
		variables: [{
			symbol: "V",
			meaning: "voltage"
		}]
	},
	{
		id: "phy-par-r",
		subject: "physics",
		yield: "high",
		name: "Resistance in parallel",
		prompt: "Reciprocals add.",
		latex: "\\frac{1}{R_{\\mathrm{total}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots + \\frac{1}{R_n}",
		variables: [{
			symbol: "R",
			meaning: "branch resistance"
		}]
	},
	{
		id: "phy-cap-qv",
		subject: "physics",
		yield: "high",
		name: "Capacitance (definition)",
		prompt: "Charge stored per volt.",
		latex: "C = \\frac{Q}{V}",
		variables: [{
			symbol: "Q",
			meaning: "charge stored"
		}, {
			symbol: "V",
			meaning: "voltage across the capacitor"
		}]
	},
	{
		id: "phy-cap-geo",
		subject: "physics",
		yield: "high",
		name: "Parallel-plate capacitance",
		prompt: "Geometry of a parallel-plate capacitor.",
		latex: "C = \\varepsilon_0 \\frac{A}{d}",
		variables: [
			{
				symbol: "\\varepsilon_0",
				meaning: "permittivity of free space"
			},
			{
				symbol: "A",
				meaning: "plate area"
			},
			{
				symbol: "d",
				meaning: "plate separation"
			}
		]
	},
	{
		id: "phy-cap-e",
		subject: "physics",
		yield: "high",
		name: "Field between capacitor plates",
		prompt: "Uniform field of a parallel-plate capacitor.",
		latex: "E = \\frac{V}{d}",
		variables: [{
			symbol: "d",
			meaning: "plate separation"
		}]
	},
	{
		id: "phy-cap-series",
		subject: "physics",
		yield: "high",
		name: "Capacitance in series",
		prompt: "Reciprocals add (like parallel resistors).",
		latex: "\\frac{1}{C_{\\mathrm{total}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\cdots + \\frac{1}{C_n}",
		variables: [{
			symbol: "C",
			meaning: "capacitance"
		}]
	},
	{
		id: "phy-cap-par",
		subject: "physics",
		yield: "high",
		name: "Capacitance in parallel",
		prompt: "Capacitances add.",
		latex: "C_{\\mathrm{total}} = C_1 + C_2 + \\cdots + C_n",
		variables: [{
			symbol: "C",
			meaning: "capacitance"
		}]
	},
	{
		id: "phy-wave-v",
		subject: "physics",
		yield: "high",
		name: "Wave speed",
		prompt: "Speed of a periodic wave.",
		latex: "v = \\lambda f",
		variables: [{
			symbol: "\\lambda",
			meaning: "wavelength"
		}, {
			symbol: "f",
			meaning: "frequency"
		}]
	},
	{
		id: "phy-db",
		subject: "physics",
		yield: "high",
		name: "Decibel level",
		prompt: "Sound intensity on a log scale.",
		latex: "\\mathrm{dB} = 10 \\log\\frac{I}{I_0}",
		variables: [{
			symbol: "I",
			meaning: "intensity"
		}, {
			symbol: "I_0",
			meaning: "reference intensity"
		}]
	},
	{
		id: "phy-photon",
		subject: "physics",
		yield: "high",
		name: "Photon energy",
		prompt: "Energy of an electromagnetic wave / photon.",
		latex: "E = hf = \\frac{hc}{\\lambda}",
		variables: [{
			symbol: "h",
			meaning: "Planck’s constant"
		}, {
			symbol: "c",
			meaning: "speed of light"
		}]
	},
	{
		id: "phy-nindex",
		subject: "physics",
		yield: "high",
		name: "Index of refraction",
		prompt: "How much a medium slows light.",
		latex: "n = \\frac{c}{v}",
		variables: [{
			symbol: "c",
			meaning: "speed of light in vacuum"
		}, {
			symbol: "v",
			meaning: "speed of light in the medium"
		}]
	},
	{
		id: "phy-snell",
		subject: "physics",
		yield: "high",
		name: "Snell’s law",
		prompt: "Refraction at an interface.",
		latex: "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
		variables: [{
			symbol: "n",
			meaning: "index of refraction"
		}, {
			symbol: "\\theta",
			meaning: "angle from the normal"
		}]
	},
	{
		id: "phy-thin-lens",
		subject: "physics",
		yield: "high",
		name: "Thin-lens equation",
		prompt: "Object, image, and focal length.",
		latex: "\\frac{1}{f} = \\frac{1}{o} + \\frac{1}{i}",
		variables: [
			{
				symbol: "f",
				meaning: "focal length"
			},
			{
				symbol: "o",
				meaning: "object distance"
			},
			{
				symbol: "i",
				meaning: "image distance"
			}
		]
	},
	{
		id: "phy-mag",
		subject: "physics",
		yield: "high",
		name: "Lateral magnification",
		prompt: "Image size relative to the object. Negative means inverted.",
		latex: "m = -\\frac{i}{o}",
		variables: [{
			symbol: "m",
			meaning: "magnification"
		}]
	},
	{
		id: "phy-diopter",
		subject: "physics",
		yield: "high",
		name: "Lens power",
		prompt: "Power in diopters when f is in meters.",
		latex: "P = \\frac{1}{f}",
		variables: [{
			symbol: "f",
			meaning: "focal length (m)"
		}]
	},
	{
		id: "phy-cent-a",
		subject: "physics",
		yield: "mid",
		name: "Centripetal acceleration",
		prompt: "Acceleration toward the center of a circular path.",
		latex: "a_c = \\frac{v^{2}}{r}",
		variables: [{
			symbol: "v",
			meaning: "tangential speed"
		}, {
			symbol: "r",
			meaning: "radius"
		}]
	},
	{
		id: "phy-cent-f",
		subject: "physics",
		yield: "mid",
		name: "Centripetal force",
		prompt: "Net force required for circular motion.",
		latex: "F_c = \\frac{m v^{2}}{r}",
		variables: [{
			symbol: "m",
			meaning: "mass"
		}]
	},
	{
		id: "phy-hooke",
		subject: "physics",
		yield: "mid",
		name: "Hooke’s law",
		prompt: "Restoring force of a spring.",
		latex: "F = -kx",
		variables: [{
			symbol: "k",
			meaning: "spring constant"
		}, {
			symbol: "x",
			meaning: "displacement from equilibrium"
		}]
	},
	{
		id: "phy-elastic",
		subject: "physics",
		yield: "mid",
		name: "Elastic potential energy",
		prompt: "Energy stored in a stretched or compressed spring.",
		latex: "PE_{\\mathrm{elastic}} = \\tfrac12 k x^{2}",
		variables: [{
			symbol: "k",
			meaning: "spring constant"
		}]
	},
	{
		id: "phy-newton-g",
		subject: "physics",
		yield: "mid",
		name: "Newton’s law of gravitation",
		prompt: "Force between two masses.",
		latex: "F_g = G \\frac{m_1 m_2}{r^{2}}",
		variables: [{
			symbol: "G",
			meaning: "universal gravitational constant"
		}]
	},
	{
		id: "phy-thermal-l",
		subject: "physics",
		yield: "mid",
		name: "Linear thermal expansion",
		prompt: "Change in length with temperature.",
		latex: "\\Delta L = \\alpha L \\Delta T",
		variables: [{
			symbol: "\\alpha",
			meaning: "linear expansion coefficient"
		}, {
			symbol: "L",
			meaning: "original length"
		}]
	},
	{
		id: "phy-thermal-v",
		subject: "physics",
		yield: "mid",
		name: "Volume thermal expansion",
		prompt: "Change in volume with temperature.",
		latex: "\\Delta V = \\beta V \\Delta T",
		variables: [{
			symbol: "\\beta",
			meaning: "volumetric expansion coefficient"
		}, {
			symbol: "V",
			meaning: "original volume"
		}]
	},
	{
		id: "phy-stand-open",
		subject: "physics",
		yield: "mid",
		name: "Standing wave (string or open pipe)",
		prompt: "Both ends same condition (open–open or string).",
		latex: "\\lambda = \\frac{2L}{n}",
		variables: [{
			symbol: "L",
			meaning: "length"
		}, {
			symbol: "n",
			meaning: "harmonic number (1, 2, 3, …)"
		}]
	},
	{
		id: "phy-stand-closed",
		subject: "physics",
		yield: "mid",
		name: "Standing wave (closed pipe)",
		prompt: "Pipe closed at one end — odd harmonics only.",
		latex: "\\lambda = \\frac{4L}{n_{\\mathrm{odd}}}",
		variables: [{
			symbol: "n_odd",
			meaning: "1, 3, 5, …"
		}]
	},
	{
		id: "phy-photo",
		subject: "physics",
		yield: "mid",
		name: "Photoelectric effect",
		prompt: "Maximum KE of an ejected electron.",
		latex: "KE_{\\max} = E_{\\mathrm{incident}} - \\phi",
		variables: [{
			symbol: "E_{incident}",
			meaning: "photon energy hf"
		}, {
			symbol: "\\phi",
			meaning: "work function"
		}]
	},
	{
		id: "phy-rydberg",
		subject: "physics",
		yield: "mid",
		name: "Rydberg equation",
		prompt: "Hydrogen-like emission/absorption wavelengths.",
		latex: "\\frac{1}{\\lambda} = R Z^{2}\\left(\\frac{1}{n_1^{2}} - \\frac{1}{n_2^{2}}\\right)",
		variables: [
			{
				symbol: "R",
				meaning: "Rydberg constant"
			},
			{
				symbol: "Z",
				meaning: "atomic number"
			},
			{
				symbol: "n",
				meaning: "principal quantum numbers"
			}
		]
	},
	{
		id: "phy-torque",
		subject: "physics",
		yield: "low",
		name: "Torque",
		prompt: "Rotational analogue of force.",
		latex: "\\tau = F d \\sin\\theta",
		variables: [{
			symbol: "d",
			meaning: "lever arm from the fulcrum"
		}, {
			symbol: "\\theta",
			meaning: "angle between force and lever arm"
		}]
	},
	{
		id: "phy-pythag",
		subject: "physics",
		yield: "low",
		name: "Pythagorean theorem",
		prompt: "Right-triangle vector components.",
		latex: "a^{2} + b^{2} = c^{2}",
		variables: [{
			symbol: "c",
			meaning: "hypotenuse"
		}]
	},
	{
		id: "phy-b-wire",
		subject: "physics",
		yield: "low",
		name: "Magnetic field around a long wire",
		prompt: "B field a distance r from a straight current.",
		latex: "B = \\frac{\\mu_0 I}{2\\pi r}",
		variables: [{
			symbol: "\\mu_0",
			meaning: "permeability of free space"
		}, {
			symbol: "I",
			meaning: "current"
		}]
	},
	{
		id: "phy-fb-q",
		subject: "physics",
		yield: "low",
		name: "Magnetic force on a charge",
		prompt: "Lorentz magnetic force.",
		latex: "F_B = q v B \\sin\\theta",
		variables: [{
			symbol: "v",
			meaning: "velocity of the charge"
		}, {
			symbol: "\\theta",
			meaning: "angle between v and B"
		}]
	},
	{
		id: "phy-fb-wire",
		subject: "physics",
		yield: "low",
		name: "Magnetic force on a wire",
		prompt: "Current-carrying wire in an external B field.",
		latex: "F_B = I \\ell B \\sin\\theta",
		variables: [{
			symbol: "\\ell",
			meaning: "length of wire in the field"
		}]
	},
	{
		id: "phy-t-spring",
		subject: "physics",
		yield: "low",
		name: "Period of a mass–spring",
		prompt: "Simple harmonic motion of a mass on a spring.",
		latex: "T = 2\\pi \\sqrt{\\frac{m}{k}}",
		variables: [{
			symbol: "m",
			meaning: "mass"
		}, {
			symbol: "k",
			meaning: "spring constant"
		}]
	},
	{
		id: "phy-t-pend",
		subject: "physics",
		yield: "low",
		name: "Period of a simple pendulum",
		prompt: "Small-angle pendulum.",
		latex: "T = 2\\pi \\sqrt{\\frac{L}{g}}",
		variables: [{
			symbol: "L",
			meaning: "length of the pendulum"
		}]
	},
	{
		id: "phy-sound",
		subject: "physics",
		yield: "low",
		name: "Speed of sound",
		prompt: "In a medium with bulk modulus B.",
		latex: "v = \\sqrt{\\frac{B}{\\rho}}",
		variables: [{
			symbol: "B",
			meaning: "bulk modulus"
		}, {
			symbol: "\\rho",
			meaning: "density of the medium"
		}]
	},
	{
		id: "phy-poiseuille",
		subject: "physics",
		yield: "conceptual",
		name: "Poiseuille’s law",
		prompt: "Laminar flow rate through a pipe — r⁴ dependence is the point.",
		latex: "Q = \\frac{\\pi r^{4} \\Delta P}{8 \\eta L}",
		variables: [
			{
				symbol: "Q",
				meaning: "volume flow rate"
			},
			{
				symbol: "\\eta",
				meaning: "viscosity"
			},
			{
				symbol: "L",
				meaning: "length of the vessel"
			}
		]
	},
	{
		id: "phy-n1",
		subject: "physics",
		yield: "conceptual",
		name: "Newton’s first law",
		prompt: "If velocity is constant, net force is zero.",
		latex: "\\vec{F}_{\\mathrm{net}} = 0 \\quad (\\text{constant velocity})",
		variables: [{
			symbol: "F_net",
			meaning: "vector sum of forces"
		}]
	},
	{
		id: "phy-n3",
		subject: "physics",
		yield: "conceptual",
		name: "Newton’s third law",
		prompt: "Action–reaction pair.",
		latex: "\\vec{F}_{AB} = -\\vec{F}_{BA}",
		variables: [{
			symbol: "F_AB",
			meaning: "force A exerts on B"
		}]
	},
	{
		id: "phy-ke-rms",
		subject: "physics",
		yield: "conceptual",
		name: "Kinetic energy of a gas particle",
		prompt: "From rms speed.",
		latex: "KE = \\tfrac12 m v_{\\mathrm{rms}}^{2}",
		variables: [{
			symbol: "v_rms",
			meaning: "root-mean-square speed"
		}]
	},
	{
		id: "phy-ke-t",
		subject: "physics",
		yield: "conceptual",
		name: "Average KE and temperature",
		prompt: "Translational KE of an ideal-gas particle. (It is 3/2, not 2/3.)",
		latex: "KE = \\tfrac32 k_B T",
		variables: [{
			symbol: "k_B",
			meaning: "Boltzmann constant"
		}, {
			symbol: "T",
			meaning: "temperature (K)"
		}]
	},
	{
		id: "phy-vrms",
		subject: "physics",
		yield: "conceptual",
		name: "Root-mean-square speed",
		prompt: "Typical molecular speed of an ideal gas.",
		latex: "v_{\\mathrm{rms}} = \\sqrt{\\frac{3RT}{M}}",
		variables: [{
			symbol: "M",
			meaning: "molar mass (kg/mol)"
		}]
	},
	{
		id: "phy-doppler",
		subject: "physics",
		yield: "conceptual",
		name: "Doppler effect",
		prompt: "Perceived frequency. Signs: toward each other raises f.",
		latex: "f' = f_0 \\frac{v \\pm v_o}{v \\pm v_s}",
		variables: [
			{
				symbol: "v",
				meaning: "speed of sound"
			},
			{
				symbol: "v_o",
				meaning: "observer speed"
			},
			{
				symbol: "v_s",
				meaning: "source speed"
			}
		]
	},
	{
		id: "phy-decay",
		subject: "physics",
		yield: "conceptual",
		name: "Exponential decay",
		prompt: "Quantity remaining after repeated fractional loss.",
		latex: "y = a(1 - b)^{x}",
		variables: [
			{
				symbol: "a",
				meaning: "initial amount"
			},
			{
				symbol: "b",
				meaning: "decay fraction per period"
			},
			{
				symbol: "x",
				meaning: "number of periods"
			}
		]
	},
	{
		id: "phy-half-life",
		subject: "physics",
		yield: "conceptual",
		name: "Half-life",
		prompt: "Radioactive half-life from the decay constant.",
		latex: "t_{1/2} = \\frac{0.693}{\\lambda}",
		variables: [{
			symbol: "\\lambda",
			meaning: "decay constant"
		}]
	},
	{
		id: "phy-c-to-f",
		subject: "physics",
		yield: "rare",
		name: "Celsius ↔ Fahrenheit",
		prompt: "Temperature conversion (historically almost never tested).",
		latex: "{}^{\\circ}\\!C = ({}^{\\circ}\\!F - 32)\\times\\tfrac{5}{9}",
		variables: [{
			symbol: "°C",
			meaning: "Celsius"
		}, {
			symbol: "°F",
			meaning: "Fahrenheit"
		}],
		note: "Inverse: °F = (°C × 9/5) + 32."
	},
	{
		id: "phy-com",
		subject: "physics",
		yield: "rare",
		name: "Center of mass",
		prompt: "Weighted average of positions.",
		latex: "x_{\\mathrm{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i}",
		variables: [{
			symbol: "m_i",
			meaning: "mass of piece i"
		}, {
			symbol: "x_i",
			meaning: "coordinate of piece i"
		}]
	},
	{
		id: "phy-pitot",
		subject: "physics",
		yield: "rare",
		name: "Pitot tube",
		prompt: "Stagnation minus static pressure gives dynamic pressure.",
		latex: "P_{\\mathrm{stag}} - P_{\\mathrm{static}} = \\tfrac12 \\rho v^{2}",
		variables: [{
			symbol: "v",
			meaning: "fluid speed"
		}]
	},
	{
		id: "phy-single-slit",
		subject: "physics",
		yield: "rare",
		name: "Single-slit diffraction minimum",
		prompt: "Location of a dark fringe.",
		latex: "a \\sin\\theta = m\\lambda",
		variables: [{
			symbol: "a",
			meaning: "slit width"
		}, {
			symbol: "m",
			meaning: "order of the minimum"
		}]
	},
	{
		id: "phy-double-max",
		subject: "physics",
		yield: "rare",
		name: "Double-slit maximum",
		prompt: "Bright fringe.",
		latex: "d \\sin\\theta = n\\lambda",
		variables: [{
			symbol: "d",
			meaning: "slit separation"
		}]
	},
	{
		id: "phy-double-min",
		subject: "physics",
		yield: "rare",
		name: "Double-slit minimum",
		prompt: "Dark fringe.",
		latex: "d \\sin\\theta = \\left(n + \\tfrac12\\right)\\lambda",
		variables: [{
			symbol: "n",
			meaning: "order of the minimum"
		}]
	},
	{
		id: "phy-emc2",
		subject: "physics",
		yield: "rare",
		name: "Mass–energy equivalence",
		prompt: "Nuclear binding energy from mass defect.",
		latex: "E = mc^{2}",
		variables: [{
			symbol: "m",
			meaning: "mass defect"
		}, {
			symbol: "c",
			meaning: "speed of light"
		}]
	},
	{
		id: "bio-mm",
		subject: "biochem",
		yield: "conceptual",
		name: "Michaelis–Menten kinetics",
		prompt: "Initial rate vs substrate. Rarely calculated; know the shape and Km.",
		latex: "v = \\frac{v_{\\max}[S]}{K_m + [S]}",
		variables: [
			{
				symbol: "v",
				meaning: "reaction rate"
			},
			{
				symbol: "v_max",
				meaning: "maximum rate"
			},
			{
				symbol: "K_m",
				meaning: "[S] at ½ v_max"
			},
			{
				symbol: "[S]",
				meaning: "substrate concentration"
			}
		]
	},
	{
		id: "bio-beer",
		subject: "biochem",
		yield: "conceptual",
		name: "Beer–Lambert law",
		prompt: "Absorbance. If tested, match units.",
		latex: "A = \\varepsilon c \\ell",
		variables: [
			{
				symbol: "A",
				meaning: "absorbance"
			},
			{
				symbol: "\\varepsilon",
				meaning: "molar absorptivity"
			},
			{
				symbol: "c",
				meaning: "concentration"
			},
			{
				symbol: "\\ell",
				meaning: "path length"
			}
		]
	},
	{
		id: "con-g",
		subject: "constants",
		yield: "high",
		name: "Universal gravitational constant",
		prompt: "Always given. Recall the value.",
		latex: "G = 6.67 \\times 10^{-11}\\,\\mathrm{N\\cdot m^{2}/kg^{2}}",
		variables: [{
			symbol: "G",
			meaning: "Newton’s gravitational constant"
		}]
	},
	{
		id: "con-rydberg",
		subject: "constants",
		yield: "mid",
		name: "Rydberg constant",
		prompt: "Always given.",
		latex: "R = 1.097 \\times 10^{7}\\,\\mathrm{m^{-1}}",
		variables: [{
			symbol: "R",
			meaning: "Rydberg constant"
		}]
	},
	{
		id: "con-kb",
		subject: "constants",
		yield: "mid",
		name: "Boltzmann constant",
		prompt: "Always given.",
		latex: "k_B = 1.38 \\times 10^{-23}\\,\\mathrm{J/K}",
		variables: [{
			symbol: "k_B",
			meaning: "Boltzmann constant"
		}]
	},
	{
		id: "con-faraday",
		subject: "constants",
		yield: "high",
		name: "Faraday’s constant",
		prompt: "Always given. Charge per mole of electrons.",
		latex: "F = 96\\,485\\,\\mathrm{C/mol}",
		variables: [{
			symbol: "F",
			meaning: "Faraday’s constant"
		}]
	},
	{
		id: "con-k",
		subject: "constants",
		yield: "high",
		name: "Coulomb’s constant",
		prompt: "Always given.",
		latex: "k = 8.99 \\times 10^{9}\\,\\mathrm{N\\cdot m^{2}/C^{2}}",
		variables: [{
			symbol: "k",
			meaning: "Coulomb’s constant"
		}]
	},
	{
		id: "con-eps",
		subject: "constants",
		yield: "mid",
		name: "Permittivity of free space",
		prompt: "Always given.",
		latex: "\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\mathrm{C^{2}/N\\cdot m^{2}}",
		variables: [{
			symbol: "\\varepsilon_0",
			meaning: "vacuum permittivity"
		}]
	},
	{
		id: "con-mu",
		subject: "constants",
		yield: "mid",
		name: "Permeability of free space",
		prompt: "Always given.",
		latex: "\\mu_0 = 4\\pi \\times 10^{-7}\\,\\mathrm{N/A^{2}}",
		variables: [{
			symbol: "\\mu_0",
			meaning: "vacuum permeability"
		}]
	},
	{
		id: "con-r",
		subject: "constants",
		yield: "high",
		name: "Ideal gas constant",
		prompt: "Sometimes given. Know both common units.",
		latex: "R = 8.314\\,\\mathrm{J\\,mol^{-1}K^{-1}} = 0.0821\\,\\mathrm{L\\,atm\\,K^{-1}mol^{-1}}",
		variables: [{
			symbol: "R",
			meaning: "ideal gas constant"
		}]
	},
	{
		id: "con-h",
		subject: "constants",
		yield: "high",
		name: "Planck’s constant",
		prompt: "Sometimes given.",
		latex: "h = 6.63 \\times 10^{-34}\\,\\mathrm{J\\cdot s}",
		variables: [{
			symbol: "h",
			meaning: "Planck’s constant"
		}]
	},
	{
		id: "con-little-g",
		subject: "constants",
		yield: "high",
		name: "g (never given)",
		prompt: "Memorize. Acceleration due to gravity.",
		latex: "g = 9.8\\,\\mathrm{m/s^{2}}",
		variables: [{
			symbol: "g",
			meaning: "near-Earth gravitational acceleration"
		}],
		note: "AAMC will not print this on the equation sheet."
	},
	{
		id: "con-water",
		subject: "constants",
		yield: "high",
		name: "Density of water (never given)",
		prompt: "Memorize every common unit.",
		latex: "\\rho_{\\mathrm{water}} = 1\\,\\mathrm{g/cm^{3}} = 1\\,\\mathrm{g/mL} = 1000\\,\\mathrm{kg/m^{3}}",
		variables: [{
			symbol: "\\rho_water",
			meaning: "density of water"
		}]
	},
	{
		id: "con-c",
		subject: "constants",
		yield: "high",
		name: "Speed of light (never given)",
		prompt: "Memorize.",
		latex: "c = 3.00 \\times 10^{8}\\,\\mathrm{m/s}",
		variables: [{
			symbol: "c",
			meaning: "speed of light in vacuum"
		}]
	}
];
function filterCards(opts) {
	const subjects = opts.subjects instanceof Set ? opts.subjects : new Set(opts.subjects);
	const yields = opts.yields instanceof Set ? opts.yields : new Set(opts.yields);
	return CARDS.filter((c) => subjects.has(c.subject) && yields.has(c.yield));
}
function shuffle(items) {
	const next = [...items];
	for (let i = next.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[next[i], next[j]] = [next[j], next[i]];
	}
	return next;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[background-color,box-shadow,transform,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0 select-none", {
	variants: {
		variant: {
			default: "bg-primary text-primary-fg hover:bg-primary/90",
			paper: "bg-paper text-ink hover:bg-paper-edge",
			ghost: "bg-transparent text-fg hover:bg-surface-2",
			outline: "bg-transparent text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)] hover:bg-surface-2",
			known: "bg-sage text-bg hover:bg-sage/90",
			again: "bg-accent text-fg hover:bg-accent/90"
		},
		size: {
			default: "h-11 px-4",
			sm: "h-9 px-3 text-xs",
			lg: "h-12 px-5 text-base",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function MathBlock({ latex, className }) {
	const html = katex.renderToString(latex, {
		displayMode: true,
		throwOnError: false,
		strict: "ignore",
		output: "html"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("katex-host w-full overflow-x-auto", className),
		dangerouslySetInnerHTML: { __html: html }
	});
}
function MathInline({ latex }) {
	const html = katex.renderToString(latex, {
		displayMode: false,
		throwOnError: false,
		strict: "ignore",
		output: "html"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { dangerouslySetInnerHTML: { __html: html } });
}
var YIELD_LABEL = {
	high: "High-yield",
	mid: "Mid-yield",
	low: "Low-yield",
	conceptual: "Conceptual",
	rare: "Rarely tested"
};
var SUBJECT_LABEL = {
	chem: "General Chemistry",
	physics: "Physics",
	biochem: "Biochemistry",
	constants: "Constants"
};
function FlashCard({ card, flipped, formulaFirst, onFlip }) {
	const showBack = flipped;
	const promptIsFormula = formulaFirst;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onFlip,
		"aria-pressed": flipped,
		"aria-label": flipped ? "Hide answer" : "Reveal answer",
		className: "group w-full text-left",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("paper-card relative mx-auto min-h-[340px] w-full max-w-2xl rounded-[1.75rem] p-6 sm:min-h-[380px] sm:p-8", "transition-transform duration-200 ease-out group-hover:-translate-y-0.5"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute left-6 right-6 top-5 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SUBJECT_LABEL[card.subject] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("rounded-full px-2.5 py-1 tracking-[0.12em]", card.yield === "high" && "bg-yield-high/15 text-yield-high", card.yield === "mid" && "bg-yield-mid/20 text-ink", card.yield === "low" && "bg-yield-low/15 text-sage", card.yield === "conceptual" && "bg-yield-conceptual/20 text-ink-soft", card.yield === "rare" && "bg-yield-rare/20 text-ink-soft"),
						children: YIELD_LABEL[card.yield]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-h-[280px] flex-col justify-center pt-8 sm:min-h-[310px]",
					children: !showBack ? promptIsFormula ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathBlock, {
						latex: card.latex,
						className: "text-ink"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-medium leading-snug text-ink sm:text-3xl",
						children: card.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-prose text-base leading-relaxed text-ink-soft",
						children: card.prompt
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							promptIsFormula ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-medium leading-snug text-ink sm:text-3xl",
								children: card.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-base leading-relaxed text-ink-soft",
								children: card.prompt
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathBlock, { latex: card.latex }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 border-t border-ink/10 pt-4 text-sm text-ink-soft",
								children: card.variables.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex flex-wrap gap-x-2 gap-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-16 font-medium text-ink",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathInline, { latex: v.symbol })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: v.meaning })]
								}, v.symbol))
							}),
							card.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm italic text-ink-soft",
								children: card.note
							}) : null
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-soft/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), showBack ? "Tap to hide" : "Tap to reveal"]
				})
			]
		})
	});
}
var KEY = "yield-deck-progress-v1";
function read() {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function write(map) {
	localStorage.setItem(KEY, JSON.stringify(map));
}
function getProgress() {
	return read();
}
function setGrade(id, grade) {
	const map = read();
	map[id] = grade;
	write(map);
	return map;
}
function clearProgress() {
	localStorage.removeItem(KEY);
}
function emptySubjects() {
	return new Set(SUBJECTS.map((s) => s.id));
}
function emptyYields() {
	return /* @__PURE__ */ new Set(["high", "mid"]);
}
function DeckApp() {
	const [view, setView] = (0, import_react.useState)("home");
	const [subjects, setSubjects] = (0, import_react.useState)(emptySubjects);
	const [yields, setYields] = (0, import_react.useState)(emptyYields);
	const [formulaFirst, setFormulaFirst] = (0, import_react.useState)(false);
	const [queue, setQueue] = (0, import_react.useState)([]);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)({});
	const [sessionKnown, setSessionKnown] = (0, import_react.useState)(0);
	const [sessionAgain, setSessionAgain] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		setProgress(getProgress());
	}, []);
	const pool = (0, import_react.useMemo)(() => filterCards({
		subjects,
		yields
	}), [subjects, yields]);
	const counts = (0, import_react.useMemo)(() => {
		let known = 0;
		let learning = 0;
		for (const card of CARDS) {
			const g = progress[card.id];
			if (g === "known") known += 1;
			else if (g === "learning") learning += 1;
		}
		return {
			known,
			learning,
			total: CARDS.length
		};
	}, [progress]);
	function toggleSubject(id) {
		setSubjects((prev) => {
			const next = new Set(prev);
			if (next.has(id)) {
				if (next.size === 1) return next;
				next.delete(id);
			} else next.add(id);
			return next;
		});
	}
	function toggleYield(id) {
		setYields((prev) => {
			const next = new Set(prev);
			if (next.has(id)) {
				if (next.size === 1) return next;
				next.delete(id);
			} else next.add(id);
			return next;
		});
	}
	function startSession() {
		const deck = shuffle(pool);
		if (deck.length === 0) return;
		setQueue(deck);
		setIndex(0);
		setFlipped(false);
		setSessionKnown(0);
		setSessionAgain(0);
		setView("study");
	}
	function gradeCurrent(grade) {
		const card = queue[index];
		if (!card) return;
		setProgress(setGrade(card.id, grade));
		if (grade === "known") setSessionKnown((n) => n + 1);
		else setSessionAgain((n) => n + 1);
		go(index + 1);
	}
	function go(nextIndex) {
		if (nextIndex >= queue.length) {
			setView("done");
			return;
		}
		if (nextIndex < 0) return;
		setIndex(nextIndex);
		setFlipped(false);
	}
	(0, import_react.useEffect)(() => {
		if (view !== "study") return;
		function onKey(e) {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
			if (e.code === "Space" || e.key === "Enter") {
				e.preventDefault();
				setFlipped((f) => !f);
			} else if (e.key === "ArrowRight") {
				e.preventDefault();
				go(index + 1);
			} else if (e.key === "ArrowLeft") {
				e.preventDefault();
				go(index - 1);
			} else if (e.key === "1" || e.key === "j" || e.key === "J") {
				e.preventDefault();
				gradeCurrent("learning");
			} else if (e.key === "2" || e.key === "k" || e.key === "K") {
				e.preventDefault();
				gradeCurrent("known");
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		view,
		index,
		queue
	]);
	const card = queue[index];
	const remaining = Math.max(queue.length - index, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh max-w-5xl flex-col px-4 py-6 sm:px-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-8 flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold uppercase tracking-[0.22em] text-primary",
					children: "MCAT equations"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl",
					children: "Yield Deck"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface px-3 py-2 text-right shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-[0.14em] text-muted",
						children: "Mastered"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-xl tabular-nums text-fg",
						children: [counts.known, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: ["/", counts.total]
						})]
					})]
				})]
			}),
			view === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {
				subjects,
				yields,
				poolSize: pool.length,
				formulaFirst,
				counts,
				onToggleSubject: toggleSubject,
				onToggleYield: toggleYield,
				onFormulaFirst: setFormulaFirst,
				onStart: startSession,
				onReset: () => {
					clearProgress();
					setProgress({});
				}
			}) : null,
			view === "study" && card ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Study, {
				card,
				index,
				total: queue.length,
				remaining,
				flipped,
				formulaFirst,
				onFlip: () => setFlipped((f) => !f),
				onPrev: () => go(index - 1),
				onNext: () => go(index + 1),
				onAgain: () => gradeCurrent("learning"),
				onKnown: () => gradeCurrent("known"),
				onExit: () => setView("home")
			}) : null,
			view === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Done, {
				known: sessionKnown,
				again: sessionAgain,
				total: queue.length,
				onAgain: startSession,
				onHome: () => setView("home")
			}) : null
		]
	});
}
function Home$1({ subjects, yields, poolSize, formulaFirst, counts, onToggleSubject, onToggleYield, onFormulaFirst, onStart, onReset }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-base leading-relaxed text-muted",
				children: "Flip cards until the high-yield equations sit in muscle memory. Filter the stack, then grade each card as you go — progress stays on this device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted",
				children: "Subject"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
				children: SUBJECTS.map((s) => {
					const on = subjects.has(s.id);
					const n = CARDS.filter((c) => c.subject === s.id).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onToggleSubject(s.id),
						className: cn("rounded-2xl px-4 py-4 text-left transition-shadow duration-150", on ? "bg-surface shadow-[var(--shadow-border-hover)]" : "bg-bg shadow-[var(--shadow-border)] opacity-70"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg text-fg",
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums text-sm text-muted",
								children: n
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: s.blurb
						})]
					}, s.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted",
				children: "Yield"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: YIELDS.map((y) => {
					const on = yields.has(y.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onToggleYield(y.id),
						className: cn("h-11 rounded-full px-4 text-sm font-medium transition-colors", on ? "bg-primary text-primary-fg" : "bg-surface text-muted"),
						children: y.label
					}, y.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer items-center gap-3 text-sm text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: formulaFirst,
						onChange: (e) => onFormulaFirst(e.target.checked),
						className: "size-4 accent-primary",
						suppressHydrationWarning: true
					}), "Show the formula first (name the equation)"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						counts.learning,
						" still learning · ",
						poolSize,
						" in this stack"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto flex flex-col gap-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					className: "min-h-12 flex-1 sm:flex-none",
					onClick: onStart,
					disabled: poolSize === 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "size-4" }),
						"Shuffle ",
						poolSize,
						" cards"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "lg",
					onClick: onReset,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Reset progress"]
				})]
			})
		]
	});
}
function Study({ card, index, total, remaining, flipped, formulaFirst, onFlip, onPrev, onNext, onAgain, onKnown, onExit }) {
	const pct = Math.round(index / total * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: onExit,
						className: "pl-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), "Deck"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "tabular-nums text-sm text-muted",
						children: [
							index + 1,
							" / ",
							total,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-2 hidden sm:inline",
								children: [
									"· ",
									remaining,
									" left"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-16" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1 overflow-hidden rounded-full bg-surface-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-primary transition-[width] duration-200 ease-out",
					style: { width: `${pct}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashCard, {
				card,
				flipped,
				formulaFirst,
				onFlip
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: onPrev,
						disabled: index === 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), "Back"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: onNext,
						children: ["Skip", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "again",
						onClick: onAgain,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Again"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "known",
						onClick: onKnown,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), "Got it"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs text-muted",
				children: "Space to flip · 1 again · 2 got it · arrows to move"
			})
		]
	});
}
function Done({ known, again, total, onAgain, onHome }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-10 text-primary" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl text-fg",
				children: "Stack complete"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "max-w-md text-muted",
				children: [
					"You marked ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-fg",
						children: known
					}),
					" as known and",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-fg",
						children: again
					}),
					" to review, out of",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-fg",
						children: total
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					onClick: onAgain,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "size-4" }), "Shuffle again"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					variant: "outline",
					onClick: onHome,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4" }), "Change filters"]
				})]
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeckApp, {});
}
//#endregion
export { Home as component };
