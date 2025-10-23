<template>
  <ccm-section>
    <h2>Text based Inputs</h2>
    <div class="stack">
      <ccm-form-field
          label="Full Name"
          help-text="Enter your first and last name"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="text"
            name="fullname"
            placeholder="John Doe"
            v-model="form.fullname"
          />
        </ccm-form-field>
        <ccm-form-field
          label="Email Address"
          help-text="We'll never share your email"
          required
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            v-model="form.email"
          />
        </ccm-form-field>
        <ccm-form-field
          label="Password"
          help-text="Minimum 8 characters"
          required
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="password"
            name="password"
            minlength="8"
            required
            v-model="form.password"
          />
        </ccm-form-field>
        <ccm-form-field
          label="Username"
          help-text="Cannot be changed"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="text"
            name="username"
            value="johndoe"
            disabled
          />
        </ccm-form-field>
        <ccm-form-field
          label="Account ID"
          help-text="Auto-generated"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="text"
            name="account-id"
            value="ACC-12345"
            readonly
          />
        </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Size Variants</h2>
    <div class="stack">
      <ccm-form-field
        label="Small Input"
        size="s"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          placeholder="Small size"
          v-model="form.small"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Medium Input (default)"
        size="m"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          placeholder="Medium size"
          v-model="form.medium"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Large Input"
        size="l"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          placeholder="Large size"
          v-model="form.large"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Extra Large Input"
        size="xl"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          placeholder="Extra large size"
          v-model="form.xlarge"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Validation States</h2>
    <div class="stack">
      <ccm-form-field
        label="Username"
        help-text="Choose a unique username"
        validation-state="default"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          placeholder="johndoe"
          v-model="form.username"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Username"
        validation-state="success"
        success-message="Username is available!"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          v-model="form.usernameSuccess"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Password"
        validation-state="error"
        error-message="Password must be at least 8 characters"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="password"
          v-model="form.passwordError"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Email"
        validation-state="warning"
        warning-message="This email domain is uncommon"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="email"
          v-model="form.emailWarning"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Email (without icon)"
        validation-state="error"
        error-message="Invalid email format"
        :show-validation-icon="false"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="email"
          v-model="form.emailNoIcon"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Label Positions</h2>
    <div class="stack">
      <ccm-form-field
        label="Email (top)"
        label-position="top"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="email"
          placeholder="you@example.com"
          v-model="form.emailTop"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Phone (inline)"
        label-position="inline"
        help-text="Label positioned inline with input"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="tel"
          placeholder="+1 (555) 123-4567"
          v-model="form.phoneInline"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Search the site"
        label-position="hidden"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="search"
          placeholder="Search..."
          aria-label="Search the site"
          v-model="form.search"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Text-Based Input Types</h2>
    <div class="stack">
      <ccm-form-field
        label="Website"
        help-text="Must be a valid URL"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="url"
          name="website"
          pattern="https?://.+"
          placeholder="https://example.com"
          v-model="form.website"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Phone Number"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="tel"
          name="phone"
          placeholder="+1 (555) 123-4567"
          v-model="form.phone"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Age"
        help-text="Must be 18 or older"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="number"
          name="age"
          min="18"
          max="120"
          v-model="form.age"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Date of Birth"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="date"
          name="dob"
          v-model="form.dob"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Appointment Time"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="time"
          name="time"
          v-model="form.time"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Appointment Date & Time"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="datetime-local"
          name="datetime"
          v-model="form.datetime"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Birth Month"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="month"
          name="month"
          v-model="form.month"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Project Week"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="week"
          name="week"
          v-model="form.week"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Search Products"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="search"
          name="search-products"
          placeholder="Search..."
          v-model="form.searchProducts"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Non-Text-Based Inputs</h2>
    <p>These inputs don't receive label padding alignment since they don't contain aligned text.</p>
    <div class="stack">
      <ccm-form-field
        label="Accept Terms & Conditions"
        label-position="inline"
        help-text="Please read and accept"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="checkbox"
          name="terms"
          v-model="form.terms"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Newsletter Subscription"
        label-position="inline"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="checkbox"
          name="newsletter"
          v-model="form.newsletter"
        />
      </ccm-form-field>

      <div class="radio-group-wrapper">
        <p class="radio-group-label">Preferred Contact Method</p>
        <ccm-form-field
          label="Email"
          label-position="inline"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="radio"
            name="contact-method"
            value="email"
            v-model="form.contactMethod"
          />
        </ccm-form-field>
        <ccm-form-field
          label="Phone"
          label-position="inline"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="radio"
            name="contact-method"
            value="phone"
            v-model="form.contactMethod"
          />
        </ccm-form-field>
        <ccm-form-field
          label="SMS"
          label-position="inline"
          v-slot="{ inputProps }"
        >
          <input
            v-bind="inputProps"
            type="radio"
            name="contact-method"
            value="sms"
            v-model="form.contactMethod"
          />
        </ccm-form-field>
      </div>

      <ccm-form-field
        label="Volume"
        help-text="Adjust audio level"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="range"
          name="volume"
          min="0"
          max="100"
          v-model="form.volume"
        />
        <output class="range-output">{{ form.volume }}%</output>
      </ccm-form-field>
      <ccm-form-field
        label="Brightness"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="range"
          name="brightness"
          min="0"
          max="100"
          v-model="form.brightness"
        />
        <output class="range-output">{{ form.brightness }}%</output>
      </ccm-form-field>

      <ccm-form-field
        label="Favorite Color"
        help-text="Pick your brand color"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="color"
          name="color"
          v-model="form.color"
        />
      </ccm-form-field>

      <ccm-form-field
        label="Profile Picture"
        help-text="Max 2MB, JPG or PNG"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="file"
          name="profile-picture"
          accept="image/jpeg,image/png"
          @change="handleFileChange"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Documents"
        help-text="Select multiple files"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="file"
          name="documents"
          multiple
          @change="handleFileChange"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Textarea Examples</h2>
    <div class="stack">
      <ccm-form-field
        label="Message"
        help-text="Maximum 500 characters"
        v-slot="{ inputProps }"
      >
        <textarea
          v-bind="inputProps"
          name="message"
          maxlength="500"
          rows="5"
          placeholder="Enter your message..."
          v-model="form.message"
        ></textarea>
      </ccm-form-field>
      <ccm-form-field
        label="Description"
        size="l"
        v-slot="{ inputProps }"
      >
        <textarea
          v-bind="inputProps"
          name="description"
          rows="8"
          placeholder="Detailed description..."
          v-model="form.description"
        ></textarea>
      </ccm-form-field>
      <ccm-form-field
        label="Comments"
        validation-state="error"
        error-message="Comments are required"
        required
        v-slot="{ inputProps }"
      >
        <textarea
          v-bind="inputProps"
          name="comments"
          rows="4"
          required
          v-model="form.comments"
        ></textarea>
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Select Dropdowns</h2>
    <div class="stack">
      <ccm-form-field
        label="Country"
        v-slot="{ inputProps }"
      >
        <select
          v-bind="inputProps"
          name="country"
          v-model="form.country"
        >
          <option value="">Choose...</option>
          <option value="us">United States</option>
          <option value="uk">United Kingdom</option>
          <option value="ca">Canada</option>
          <option value="au">Australia</option>
          <option value="de">Germany</option>
        </select>
      </ccm-form-field>
      <ccm-form-field
        label="Subscription Plan"
        required
        help-text="Choose your plan"
        v-slot="{ inputProps }"
      >
        <select
          v-bind="inputProps"
          name="plan"
          required
          v-model="form.plan"
        >
          <option value="">Select a plan...</option>
          <option value="free">Free</option>
          <option value="pro">Pro ($9/mo)</option>
          <option value="business">Business ($29/mo)</option>
          <option value="enterprise">Enterprise (Custom)</option>
        </select>
      </ccm-form-field>
      <ccm-form-field
        label="Department"
        size="l"
        v-slot="{ inputProps }"
      >
        <select
          v-bind="inputProps"
          name="department"
          v-model="form.department"
        >
          <option value="">Choose department...</option>
          <option value="engineering">Engineering</option>
          <option value="design">Design</option>
          <option value="marketing">Marketing</option>
          <option value="sales">Sales</option>
          <option value="support">Support</option>
        </select>
      </ccm-form-field>
      <ccm-form-field
        label="Account Type"
        validation-state="error"
        error-message="Please select an account type"
        required
        v-slot="{ inputProps }"
      >
        <select
          v-bind="inputProps"
          name="account-type"
          required
          v-model="form.accountType"
        >
          <option value="">Select...</option>
          <option value="personal">Personal</option>
          <option value="business">Business</option>
        </select>
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Native HTML5 Validation</h2>
    <div class="stack">
      <ccm-form-field
        label="Product Code"
        help-text="Format: XXX-999"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          name="product-code"
          pattern="[A-Z]{3}-[0-9]{3}"
          placeholder="ABC-123"
          title="Three uppercase letters, dash, three numbers"
          v-model="form.productCode"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Username"
        help-text="Between 3 and 20 characters"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          name="username-validation"
          minlength="3"
          maxlength="20"
          v-model="form.usernameValidation"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Quantity"
        help-text="Between 1 and 100"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="number"
          name="quantity"
          min="1"
          max="100"
          v-model="form.quantity"
        />
      </ccm-form-field>
      <ccm-form-field
        label="Price"
        help-text="Multiples of 0.50"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="number"
          name="price"
          min="0"
          step="0.50"
          v-model="form.price"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Graceful Degradation</h2>
    <p>When no input is provided in the slot, the component automatically renders a default text input with all proper bindings.</p>
    <div class="stack">
      <ccm-form-field
        label="Auto-generated Input"
        help-text="This uses the default fallback input"
      />
      <ccm-form-field
        label="Default Input with Error"
        validation-state="error"
        error-message="Field is required"
      />
      <ccm-form-field
        label="Large Default Input"
        size="l"
        help-text="Graceful degradation works with all sizes"
      />
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Without Scoped Slot</h2>
    <p>These examples don't use v-slot and lose automatic ARIA bindings.</p>
    <div class="stack">
      <ccm-form-field label="Name">
        <input
          type="text"
          placeholder="Your name"
          v-model="form.simpleName"
        />
      </ccm-form-field>
      <ccm-form-field label="Search" label-position="hidden">
        <input
          type="search"
          placeholder="Search..."
          aria-label="Search the site"
          v-model="form.simpleSearch"
        />
      </ccm-form-field>
    </div>
  </ccm-section>

  <ccm-section>
    <h2>Complete Contact Form</h2>
    <form @submit.prevent="handleSubmit" class="stack">
      <ccm-form-field
        label="Full Name"
        required
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="text"
          name="contact-name"
          required
          v-model="contactForm.name"
        />
      </ccm-form-field>

      <ccm-form-field
        label="Email Address"
        required
        :validation-state="emailValidation.state"
        :error-message="emailValidation.message"
        :success-message="emailValidation.success"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="email"
          name="contact-email"
          required
          @blur="validateEmail"
          v-model="contactForm.email"
        />
      </ccm-form-field>

      <ccm-form-field
        label="Phone Number"
        help-text="Optional"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="tel"
          name="contact-phone"
          v-model="contactForm.phone"
        />
      </ccm-form-field>

      <ccm-form-field
        label="Subject"
        required
        v-slot="{ inputProps }"
      >
        <select
          v-bind="inputProps"
          name="contact-subject"
          required
          v-model="contactForm.subject"
        >
          <option value="">Choose a subject...</option>
          <option value="general">General Inquiry</option>
          <option value="support">Technical Support</option>
          <option value="sales">Sales Question</option>
          <option value="feedback">Feedback</option>
        </select>
      </ccm-form-field>

      <ccm-form-field
        label="Message"
        required
        help-text="Please provide detailed information"
        size="l"
        v-slot="{ inputProps }"
      >
        <textarea
          v-bind="inputProps"
          name="contact-message"
          rows="6"
          required
          v-model="contactForm.message"
        ></textarea>
      </ccm-form-field>

      <ccm-form-field
        label="Subscribe to newsletter"
        label-position="inline"
        v-slot="{ inputProps }"
      >
        <input
          v-bind="inputProps"
          type="checkbox"
          name="contact-newsletter"
          v-model="contactForm.newsletter"
        />
      </ccm-form-field>

      <div class="form-actions">
        <ccm-button type="submit" variant="primary" size="l">
          Send Message
        </ccm-button>
        <ccm-button type="button" variant="ghost" @click="resetForm">
          Reset
        </ccm-button>
      </div>
    </form>
  </ccm-section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

definePageMeta({
  hero: {
    brow: 'Documentation',
    title: 'Form Field',
    tagline: 'Comprehensive examples of ccmFormField component',
    size: 'l'
  }
})

// Form data
const form = reactive({
  fullname: '',
  email: '',
  password: '',
  small: '',
  medium: '',
  large: '',
  xlarge: '',
  username: '',
  usernameSuccess: 'johndoe123',
  passwordError: 'pass',
  emailWarning: 'user@example.xyz',
  emailNoIcon: 'invalid',
  emailTop: '',
  phoneInline: '',
  search: '',
  website: '',
  phone: '',
  age: '',
  dob: '',
  time: '',
  datetime: '',
  month: '',
  week: '',
  searchProducts: '',
  terms: false,
  newsletter: false,
  contactMethod: 'email',
  volume: 50,
  brightness: 75,
  color: '#3b82f6',
  message: '',
  description: '',
  comments: '',
  country: '',
  plan: '',
  department: '',
  accountType: '',
  productCode: '',
  usernameValidation: '',
  quantity: 1,
  price: 0,
  simpleName: '',
  simpleSearch: ''
})

// Contact form
const contactForm = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  newsletter: false
})

// Email validation
const emailValidation = reactive({
  state: 'default',
  message: '',
  success: ''
})

function validateEmail() {
  if (!contactForm.email) {
    emailValidation.state = 'default'
    emailValidation.message = ''
    emailValidation.success = ''
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (emailRegex.test(contactForm.email)) {
    emailValidation.state = 'success'
    emailValidation.message = ''
    emailValidation.success = 'Email format is valid'
  } else {
    emailValidation.state = 'error'
    emailValidation.message = 'Please enter a valid email address'
    emailValidation.success = ''
  }
}

function handleSubmit() {
  console.log('Form submitted:', contactForm)
  alert('Form submitted! Check console for data.')
}

function resetForm() {
  Object.keys(contactForm).forEach(key => {
    if (typeof contactForm[key] === 'boolean') {
      contactForm[key] = false
    } else {
      contactForm[key] = ''
    }
  })
  emailValidation.state = 'default'
  emailValidation.message = ''
  emailValidation.success = ''
}

function handleFileChange(event) {
  const files = event.target.files
  console.log('Files selected:', files)
}
</script>

<style scoped>
.form-actions {
  display: flex;
  gap: var(--space-s);
  margin-block-start: var(--space-m);
}

.radio-group-wrapper {
  padding: var(--space-s);
  border: 2px solid var(--color-base-tint-20);
  border-radius: var(--border-radius-m);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.radio-group-label {
  font-size: var(--size--1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-base);
  margin: 0;
  margin-block-end: var(--space-3xs);
}

.range-output {
  display: inline-block;
  margin-inline-start: var(--space-s);
  font-size: var(--size--1);
  font-weight: var(--font-weight-medium);
  color: var(--color-base);
  min-width: 3ch;
}

@media (max-width: 768px) {
  .form-actions {
    flex-direction: column;
  }
}
</style>
