<script setup lang="ts">
import { CalendarDate, Time } from '@internationalized/date'

const fieldVariants = ['outline', 'soft', 'subtle', 'ghost'] as const
const text = ref('Mini PC')
const fruits = ['Apple', 'Banana', 'Cherry', 'Grape']
const fruit = ref('Banana')
const picked = ref(['Apple', 'Cherry'])
const tags = ref(['Ryzen 7', '32 GB'])
const amount = ref(5)
const pin = ref(['4', '2'])
const date = shallowRef(new CalendarDate(2026, 11, 28))
const time = shallowRef(new Time(14, 30))
const checked = ref(true)
const groupValue = ref(['wifi'])
const radio = ref('monthly')
const on = ref(true)
const range = ref(40)
const color = ref('#1d93d2')
const stars = ref(3)
const toggled = ref(true)
const align = ref('left')
const listed = fruits.map(label => ({ label, icon: 'i-solar-leaf-bold' }))
const options = [
  { label: 'Wi-Fi 6E', value: 'wifi', description: 'Tri-band wireless' },
  { label: '2.5G Ethernet', value: 'lan', description: 'Two ports' },
  { label: 'OCuLink', value: 'oculink', description: 'For an external graphics card' }
]
const plans = [
  { label: 'Monthly', value: 'monthly', description: 'Billed every month' },
  { label: 'Yearly', value: 'yearly', description: 'Two months free' }
]
</script>

<template>
  <Demo title="Input · variants and states">
    <UInput
      v-for="variant in fieldVariants"
      :key="variant"
      v-model="text"
      :variant="variant"
      :placeholder="variant"
      class="w-44"
    />
    <UInput
      placeholder="Search…"
      icon="i-solar-magnifier-linear"
      class="w-44"
    />
    <UInput
      placeholder="Focused"
      autofocus
      class="w-44"
    />
    <UInput
      placeholder="Disabled"
      disabled
      class="w-44"
    />
    <UInput
      model-value="Wrong value"
      color="error"
      highlight
      class="w-44"
    />
    <UInput
      v-for="size in (['xs', 'sm', 'lg', 'xl'] as const)"
      :key="size"
      :size="size"
      :placeholder="size"
      class="w-32"
    />
  </Demo>

  <Demo title="Textarea · Number · Pin · Tags · Date · Time">
    <UTextarea
      placeholder="Write a message…"
      class="w-64"
    />
    <UInputNumber
      v-model="amount"
      class="w-32"
    />
    <UInputNumber
      v-model="amount"
      orientation="vertical"
      class="w-32"
    />
    <UPinInput
      v-model="pin"
      :length="4"
    />
    <UInputTags
      v-model="tags"
      placeholder="Add…"
      class="w-64"
    />
    <UInputDate v-model="date" />
    <UInputTime v-model="time" />
  </Demo>

  <Demo title="Select · SelectMenu · InputMenu">
    <USelect
      v-model="fruit"
      :items="fruits"
      class="w-44"
    />
    <USelect
      v-model="fruit"
      :items="fruits"
      variant="subtle"
      class="w-44"
    />
    <USelectMenu
      v-model="picked"
      :items="fruits"
      multiple
      class="w-52"
    />
    <UInputMenu
      v-model="fruit"
      :items="fruits"
      class="w-44"
    />
    <UInputMenu
      v-model="picked"
      :items="fruits"
      multiple
      class="w-64"
    />
  </Demo>

  <Demo title="Checkbox · Radio · Switch · Toggle">
    <div class="space-y-2">
      <UCheckbox
        v-model="checked"
        label="Checked"
      />
      <UCheckbox label="Unchecked" />
      <UCheckbox
        model-value="indeterminate"
        label="Indeterminate"
      />
      <UCheckbox
        disabled
        label="Disabled"
      />
    </div>
    <UCheckboxGroup
      v-model="groupValue"
      :items="options"
      variant="card"
      class="w-64"
    />
    <UCheckboxGroup
      v-model="groupValue"
      :items="options"
      variant="table"
      class="w-64"
    />
    <URadioGroup
      v-model="radio"
      :items="plans"
    />
    <URadioGroup
      v-model="radio"
      :items="plans"
      variant="card"
      class="w-56"
    />
    <URadioGroup
      v-model="radio"
      :items="plans"
      variant="table"
      class="w-56"
    />
    <div class="space-y-3">
      <USwitch
        v-model="on"
        label="Notifications"
      />
      <USwitch label="Off" />
      <USwitch
        v-model="on"
        color="secondary"
        size="lg"
        label="Accent"
      />
    </div>
    <UToggle
      v-model="toggled"
      icon="i-solar-text-bold-bold"
      aria-label="Bold"
    />
    <UToggleGroup
      v-model="align"
      :items="[{ value: 'left', icon: 'i-solar-align-left-linear' }, { value: 'center', icon: 'i-solar-align-horizontal-center-linear' }, { value: 'right', icon: 'i-solar-align-right-linear' }]"
    />
  </Demo>

  <Demo title="Slider · Rating · ColorPicker · Calendar">
    <div class="w-56 space-y-5">
      <USlider v-model="range" />
      <USlider
        :model-value="[20, 70]"
        color="secondary"
      />
      <UInputRating v-model="stars" />
    </div>
    <UColorPicker v-model="color" />
    <UCalendar v-model="date" />
    <UCard>
      <UCalendar
        v-model="date"
        color="secondary"
      />
    </UCard>
  </Demo>

  <Demo title="FileUpload · Listbox">
    <UFileUpload
      label="Drop a file here"
      description="PNG or JPG, up to 2 MB"
      class="w-72"
    />
    <UFileUpload
      variant="button"
      class="w-16"
    />
    <UListbox
      :model-value="listed[1]"
      :items="listed"
      filter
      class="w-56"
    />
  </Demo>

  <Demo title="FormField · Form · AuthForm">
    <UCard class="w-80">
      <div class="space-y-4">
        <UFormField
          label="Email"
          description="We answer within a day."
          required
        >
          <UInput
            placeholder="you@example.com"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Name"
          error="Enter your name."
        >
          <UInput class="w-full" />
        </UFormField>
        <UFormField
          label="Plan"
          hint="Optional"
          help="You can change it later."
        >
          <USelect
            v-model="fruit"
            :items="fruits"
            class="w-full"
          />
        </UFormField>
        <UButton
          label="Send"
          block
        />
      </div>
    </UCard>
    <UCard class="w-96">
      <UAuthForm
        title="Sign in"
        description="Enter your details to continue."
        icon="i-solar-user-bold"
        :fields="[{ name: 'email', type: 'email', label: 'Email', placeholder: 'you@example.com' }, { name: 'password', type: 'password', label: 'Password' }, { name: 'remember', type: 'checkbox', label: 'Remember me' }]"
        :providers="[{ label: 'Continue with GitHub', icon: 'i-simple-icons-github', color: 'neutral', variant: 'outline' }]"
      />
    </UCard>
  </Demo>
</template>
