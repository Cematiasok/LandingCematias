import { test, expect } from '@playwright/test';

test('Debe cargar la página principal con el título correcto', async ({ page }) => {
  // Ir a la raíz del sitio
  await page.goto('/');

  // Verificar que el título coincida con nuestras metaetiquetas SEO
  await expect(page).toHaveTitle('[hvmd.dev] - Arquitectura de Software & IA');
});

test('Debe cambiar el contenido del terminal al hacer click en un servicio', async ({ page }) => {
  await page.goto('/');

  // Hacer click en el botón del servicio "DESARROLLO A MEDIDA"
  const customServiceBtn = page.locator('button[data-service-id="custom"]');
  await customServiceBtn.click();

  // Verificar que la terminal muestre la salida correspondiente
  const terminalOutput = page.locator('#terminal-output');
  await expect(terminalOutput).toContainText('[SYS] Loading business logic rules...');
});
