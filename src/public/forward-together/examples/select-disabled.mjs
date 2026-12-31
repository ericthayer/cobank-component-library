export const name = 'select-disabled';

export const markup = `<div class="field">
  <label for="branch">Branch</label>
  <select id="branch" name="branch" disabled aria-describedby="branch-hint">
    <option>Select a region first</option>
  </select>
  <p id="branch-hint">Choose a region to see its branches.</p>
</div>`;
