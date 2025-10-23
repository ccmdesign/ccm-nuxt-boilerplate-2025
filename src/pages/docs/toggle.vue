<template>
  <div class="demo-page">
    <ccmSection>
      <h1>Toggle Button Component Demo</h1>

      <section class="demo-section">
        <h2>Pressed Mode (Default)</h2>

        <div class="demo-group">
          <h3>Basic Toggle</h3>
          <ccmToggleButton
            label="Notify by email"
            v-model="emailNotifications"
          />
          <p>State: {{ emailNotifications }}</p>
        </div>

        <div class="demo-group">
          <h3>With Custom Icons</h3>
          <ccmToggleButton
            label="Favorite"
            on-icon="favorite"
            off-icon="favorite_border"
            v-model="isFavorite"
          />
          <p>State: {{ isFavorite }}</p>
        </div>

        <div class="demo-group">
          <h3>Icon Position</h3>
          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <ccmToggleButton
              label="Icon Before"
              icon-position="before"
              v-model="toggle1"
            />
            <ccmToggleButton
              label="Icon After"
              icon-position="after"
              v-model="toggle2"
            />
            <ccmToggleButton
              label="No Icon"
              :show-icon="false"
              v-model="toggle3"
            />
          </div>
        </div>

        <div class="demo-group">
          <h3>Size Variants</h3>
          <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
            <ccmToggleButton label="Small" size="s" v-model="sizeS" />
            <ccmToggleButton label="Medium" size="m" v-model="sizeM" />
            <ccmToggleButton label="Large" size="l" v-model="sizeL" />
            <ccmToggleButton label="Extra Large" size="xl" v-model="sizeXL" />
          </div>
        </div>

        <div class="demo-group">
          <h3>Visual Variants</h3>
          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <ccmToggleButton label="Default" variant="default" v-model="variantDefault" />
            <ccmToggleButton label="Minimal" variant="minimal" v-model="variantMinimal" />
            <ccmToggleButton label="Outline" variant="outline" v-model="variantOutline" />
          </div>
        </div>

        <div class="demo-group">
          <h3>Disabled State</h3>
          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <ccmToggleButton label="Disabled Off" :disabled="true" :pressed="false" />
            <ccmToggleButton label="Disabled On" :disabled="true" :pressed="true" />
          </div>
        </div>

        <div class="demo-group">
          <h3>Common Use Cases</h3>
          <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-start;">
            <ccmToggleButton
              label="Visibility"
              on-icon="visibility"
              off-icon="visibility_off"
              v-model="isVisible"
            />
            <ccmToggleButton
              label="Sound"
              on-icon="volume_up"
              off-icon="volume_off"
              v-model="soundEnabled"
            />
            <ccmToggleButton
              label="Lock"
              on-icon="lock"
              off-icon="lock_open"
              v-model="isLocked"
            />
            <ccmToggleButton
              label="Bookmark"
              on-icon="bookmark"
              off-icon="bookmark_border"
              v-model="isBookmarked"
            />
          </div>
        </div>
      </section>

      <section class="demo-section">
        <h2>Switch Mode</h2>

        <div class="demo-group">
          <h3>Basic Switch</h3>
          <ccmToggleButton
            mode="switch"
            label="Dark mode"
            v-model="darkMode"
          />
          <p>State: {{ darkMode }}</p>
        </div>

        <div class="demo-group">
          <h3>Switch with Custom Icons</h3>
          <ccmToggleButton
            mode="switch"
            label="Dark mode"
            on-icon="dark_mode"
            off-icon="light_mode"
            v-model="darkModeCustom"
          />
          <p>State: {{ darkModeCustom }}</p>
        </div>

        <div class="demo-group">
          <h3>Switch with Text Labels</h3>
          <ccmToggleButton
            mode="switch"
            label="Notifications"
            on-icon="notifications_active"
            off-icon="notifications_off"
            :show-state-labels="true"
            v-model="notificationsWithLabels"
          />
          <p>State: {{ notificationsWithLabels }}</p>
        </div>

        <div class="demo-group">
          <h3>Switch Sizes</h3>
          <div style="display: flex; gap: 1rem; align-items: center; flex-direction: column; align-items: flex-start;">
            <ccmToggleButton
              mode="switch"
              label="Small"
              size="s"
              v-model="switchS"
            />
            <ccmToggleButton
              mode="switch"
              label="Medium"
              size="m"
              v-model="switchM"
            />
            <ccmToggleButton
              mode="switch"
              label="Large"
              size="l"
              v-model="switchL"
            />
            <ccmToggleButton
              mode="switch"
              label="Extra Large"
              size="xl"
              v-model="switchXL"
            />
          </div>
        </div>

        <div class="demo-group">
          <h3>Switch Variants</h3>
          <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-start;">
            <ccmToggleButton
              mode="switch"
              label="Default"
              variant="default"
              v-model="switchVariantDefault"
            />
            <ccmToggleButton
              mode="switch"
              label="Minimal"
              variant="minimal"
              v-model="switchVariantMinimal"
            />
            <ccmToggleButton
              mode="switch"
              label="Outline"
              variant="outline"
              v-model="switchVariantOutline"
            />
          </div>
        </div>

        <div class="demo-group">
          <h3>Common Switch Use Cases</h3>
          <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-start;">
            <ccmToggleButton
              mode="switch"
              label="WiFi"
              on-icon="wifi"
              off-icon="wifi_off"
              v-model="wifiEnabled"
            />
            <ccmToggleButton
              mode="switch"
              label="Bluetooth"
              on-icon="bluetooth"
              off-icon="bluetooth_disabled"
              v-model="bluetoothEnabled"
            />
            <ccmToggleButton
              mode="switch"
              label="Airplane Mode"
              on-icon="flight"
              off-icon="flight_takeoff"
              v-model="airplaneModeEnabled"
            />
          </div>
        </div>

        <div class="demo-group">
          <h3>Disabled Switches</h3>
          <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-start;">
            <ccmToggleButton
              mode="switch"
              label="Disabled Off"
              :disabled="true"
              :checked="false"
            />
            <ccmToggleButton
              mode="switch"
              label="Disabled On"
              :disabled="true"
              :checked="true"
            />
          </div>
        </div>
      </section>

      <section class="demo-section">
        <h2>Event Handling</h2>

        <div class="demo-group">
          <h3>Toggle Event</h3>
          <ccmToggleButton
            label="Track events"
            v-model="eventToggle"
            @toggle="handleToggle"
          />
          <p>Last event: {{ lastEvent }}</p>
        </div>
      </section>
    </ccmSection>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Pressed mode states
const emailNotifications = ref(false)
const isFavorite = ref(true)
const toggle1 = ref(false)
const toggle2 = ref(false)
const toggle3 = ref(false)
const sizeS = ref(false)
const sizeM = ref(true)
const sizeL = ref(false)
const sizeXL = ref(false)
const variantDefault = ref(true)
const variantMinimal = ref(false)
const variantOutline = ref(false)
const isVisible = ref(true)
const soundEnabled = ref(false)
const isLocked = ref(false)
const isBookmarked = ref(true)

// Switch mode states
const darkMode = ref(false)
const darkModeCustom = ref(true)
const notificationsWithLabels = ref(false)
const switchS = ref(false)
const switchM = ref(true)
const switchL = ref(false)
const switchXL = ref(false)
const switchVariantDefault = ref(true)
const switchVariantMinimal = ref(false)
const switchVariantOutline = ref(false)
const wifiEnabled = ref(true)
const bluetoothEnabled = ref(false)
const airplaneModeEnabled = ref(false)

// Event handling
const eventToggle = ref(false)
const lastEvent = ref('No events yet')

const handleToggle = (newState) => {
  lastEvent.value = `Toggle changed to: ${newState} at ${new Date().toLocaleTimeString()}`
}
</script>

<style scoped>
.demo-page {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.demo-section {
  margin-block: 3rem;
  padding-block: 2rem;
  border-block-start: 1px solid var(--color-border);
}

.demo-group {
  margin-block: 2rem;
  padding: 1.5rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-m);
}

.demo-group h3 {
  margin-block-end: 1rem;
  color: var(--color-primary);
}

.demo-group p {
  margin-block-start: 1rem;
  font-size: var(--size--1);
  color: var(--color-text-secondary);
}
</style>