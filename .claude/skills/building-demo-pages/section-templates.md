# Demo Page Section Templates

Standard structures for all demo page sections.

## Basic Examples (Required)

```vue
<ccmSection>
  <div class="stack">
    <h2>Basic Examples</h2>
    <p class="description">Default component with minimal configuration</p>
    <div class="cluster">
      <ccmComponent label="Example 1" />
      <ccmComponent label="Example 2" />
      <ccmComponent label="Example 3" />
    </div>
  </div>
</ccmSection>
```

**Guidelines:**
- Show simplest usage
- Use default props
- Realistic labels (not "Button 1")
- 3-5 examples

## Sizes Section

```vue
<ccmSection>
  <div class="stack">
    <h2>Sizes</h2>
    <div class="cluster">
      <ccmComponent size="s" label="Small" />
      <ccmComponent size="m" label="Medium" />
      <ccmComponent size="l" label="Large" />
      <ccmComponent size="xl" label="Extra Large" />
    </div>
  </div>
</ccmSection>
```

## Variants Section

```vue
<ccmSection>
  <div class="stack">
    <h2>Variants</h2>

    <h3>Filled</h3>
    <p class="description">For primary actions</p>
    <div class="cluster">
      <ccmComponent variant="filled" color="neutral" label="Neutral" />
      <ccmComponent variant="filled" color="primary" label="Primary" />
      <ccmComponent variant="filled" color="success" label="Success" />
    </div>

    <h3>Outlined</h3>
    <p class="description">For secondary actions</p>
    <div class="cluster">
      <ccmComponent variant="outlined" color="neutral" label="Neutral" />
      <ccmComponent variant="outlined" color="primary" label="Primary" />
    </div>
  </div>
</ccmSection>
```

## Interactive Examples

```vue
<ccmSection>
  <div class="stack">
    <h2>Interactive Examples</h2>
    <p class="description">Click to interact</p>

    <div class="cluster">
      <ccmComponent
        v-for="item in items"
        :key="item.id"
        v-bind="item.props"
        @click="handleClick(item.id)"
      />
    </div>

    <p class="active-filters">
      Last clicked: {{ lastClicked || 'None' }}
    </p>
  </div>
</ccmSection>
```

## States Section

```vue
<ccmSection>
  <div class="stack">
    <h2>States</h2>

    <h3>Disabled State</h3>
    <div class="cluster">
      <ccmComponent disabled label="Disabled" />
      <ccmComponent disabled variant="primary" label="Disabled Primary" />
    </div>

    <h3>Loading State</h3>
    <div class="cluster">
      <ccmComponent loading label="Loading" />
    </div>
  </div>
</ccmSection>
```

## Real-World Use Cases (Required)

```vue
<ccmSection>
  <div class="stack">
    <h2>Real-World Use Cases</h2>

    <h3>Use Case 1</h3>
    <div class="cluster">
      <ccmComponent label="Realistic Example" />
    </div>

    <h3>Use Case 2</h3>
    <div class="cluster">
      <ccmComponent label="Another Example" />
    </div>
  </div>
</ccmSection>
```

**Common use cases:**
- Form submissions
- Navigation menus
- Blog post tags
- Status indicators
- User actions
- Filtering/search

## Comparison Grid (Optional)

```vue
<ccmSection>
  <div class="stack">
    <h2>Size × Variant Comparison</h2>
    <div class="stack">
      <div class="cluster">
        <div class="grid-label">Small</div>
        <ccmComponent size="s" variant="filled" label="Filled" />
        <ccmComponent size="s" variant="outlined" label="Outlined" />
      </div>
      <div class="cluster">
        <div class="grid-label">Medium</div>
        <ccmComponent size="m" variant="filled" label="Filled" />
        <ccmComponent size="m" variant="outlined" label="Outlined" />
      </div>
    </div>
  </div>
</ccmSection>
```