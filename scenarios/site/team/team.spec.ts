import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';

import { GROUPS, memberCaptions, teamLocators } from './locators';

test.describe('Team page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/team');
  });

  test('Open the Team page', { tag: VISITOR }, async ({ page }) => {
    const team = teamLocators(page);

    await expect(team.heading).toBeVisible();
    await expect(team.discoverTeam).toBeVisible();
  });

  test('The team is split into three groups', { tag: VISITOR }, async ({ page }) => {
    const team = teamLocators(page);

    for (const group of GROUPS) {
      await expect(team.group(group)).toBeVisible();
    }
  });

  test('Every member is pictured under their own name', { tag: VISITOR }, async ({ page }) => {
    const team = teamLocators(page);

    await expect(team.memberPhoto('Henry Markram')).toBeVisible();
    await expect(team.member('Henry Markram')).toContainText('President');

    await expect(team.members.first()).toBeVisible();
    for (const { alt, name } of await memberCaptions(page)) {
      expect(name, 'every member is named').not.toBe('');
      expect(alt, `the photo of ${name} is captioned with their name`).toBe(name);
    }

    await expect(team.groupPhoto).toHaveCount(1);
    await expect(team.groupPhoto).toHaveAttribute('alt', /whole team/i);
  });
});
