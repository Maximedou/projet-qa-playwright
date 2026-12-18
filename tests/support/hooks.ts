// tests/support/hooks.ts
// Les hooks s'exécutent autour de CHAQUE scénario Cucumber :
//  - Before   : ouvre une page neuve et crée les Page Objects (objets neufs à chaque scénario)
//  - After    : en cas d'échec, joint une capture au rapport et enregistre une trace
//  - AfterAll : ferme le navigateur
// Les Page Objects sont exportés ici et importés par les steps : on n'en crée jamais
// en haut d'un fichier de steps. Chaque parcours ajoute son Page Object ci-dessous
// (en cas de conflit git sur ce fichier : garder les lignes des deux côtés).
import { Before, After, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage'; // parcours 3

const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com/';

// Cucumber coupe une étape après 5 s par défaut : trop court pour un navigateur.
setDefaultTimeout(30_000);

let browser: Browser | undefined;
let context: BrowserContext;
export let page: Page;
export let loginPage: LoginPage;
// Parcours 1, 2, 3 : ajouter ici « export let xxxPage: XxxPage; »
export let inventoryPage: InventoryPage; // parcours 2
export let cartPage: CartPage; // parcours 2
export let checkoutPage: CheckoutPage; // parcours 3

Before(async function () {
  // Le navigateur n'est lancé qu'une fois, puis réutilisé
  if (!browser) {
    const headed = Boolean(this.parameters.headed); // profil "headed"
    browser = await chromium.launch({ headless: !headed, slowMo: headed ? 300 : 0 });
  }
  // Un contexte neuf par scénario = isolation (cookies, panier vidés)
  context = await browser.newContext({ baseURL: BASE_URL });
  await context.tracing.start({ screenshots: true, snapshots: true });
  page = await context.newPage();
  loginPage = new LoginPage(page);
  // Parcours 1, 2, 3 : ajouter ici « xxxPage = new XxxPage(page); »
  inventoryPage = new InventoryPage(page); // parcours 2
  cartPage = new CartPage(page); // parcours 2
  checkoutPage = new CheckoutPage(page); // parcours 3
});

After(async function ({ pickle, result }) {
  if (result?.status === Status.FAILED) {
    this.attach(await page.screenshot(), 'image/png');
    const nom = pickle.name.replace(/[^a-z0-9]+/gi, '-');
    await context.tracing.stop({ path: `test-results/cucumber/${nom}.zip` });
  } else {
    await context.tracing.stop();
  }
  await context.close();
});

AfterAll(async function () {
  await browser?.close();
});
