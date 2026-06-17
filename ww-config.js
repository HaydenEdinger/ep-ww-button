// ww-config.js
export default {
  editor: {
    label: {
      en: 'Shadcn Button',
    },
    icon: 'cursor-click',
  },
  properties: {
    label: {
      label: { en: 'Button Text' },
      type: 'Text',
      section: 'settings',
      defaultValue: 'Click me',
      bindable: true,
    },
    contentMode: {
      label: { en: 'Content Type' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'label', label: { en: 'Label Only' } },
          { value: 'both', label: { en: 'Icon + Label' } },
          { value: 'icon', label: { en: 'Icon Only' } },
        ],
      },
      defaultValue: 'label',
      bindable: true,
    },
    icon: {
      label: { en: 'Icon' },
      type: 'Icon',
      section: 'settings',
      defaultValue: '', 
      hidden: (content) => content?.contentMode === 'label',
    },
    iconPosition: {
      label: { en: 'Icon Position' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'left', label: { en: 'Left of text' } },
          { value: 'right', label: { en: 'Right of text' } },
        ],
      },
      defaultValue: 'left',
      hidden: (content) => content?.contentMode !== 'both',
      bindable: true,
    },
    variant: {
      label: { en: 'Variant' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'default', label: { en: 'Primary' } },
          { value: 'secondary', label: { en: 'Secondary' } },
          { value: 'accent', label: { en: 'Accent' } },
          { value: 'destructive', label: { en: 'Destructive' } },
          { value: 'outline', label: { en: 'Outline' } },
          { value: 'ghost', label: { en: 'Ghost' } },
          { value: 'link', label: { en: 'Link' } },
        ],
      },
      defaultValue: 'default',
      bindable: true,
    },
    size: {
      label: { en: 'Size' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'default', label: { en: 'Default' } },
          { value: 'sm', label: { en: 'Small' } },
          { value: 'lg', label: { en: 'Large' } },
          { value: 'icon', label: { en: 'Icon' } },
        ],
      },
      defaultValue: 'default',
      bindable: true,
    },
    shape: {
      label: { en: 'Shape' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'pill', label: { en: 'Pill' } },
          { value: 'rounded', label: { en: 'Rounded' } },
        ],
      },
      defaultValue: 'pill',
      bindable: true,
    },
    disabled: {
      label: { en: 'Disabled' },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
    },
  },
  triggerEvents: [
    {
      name: 'click',
      label: { en: 'On click' },
      event: { label: '' },
    },
  ],
};