import { FormLoader } from '#/shared/form/components/form-loader.tsx'
import { FormSubmit } from '#/shared/form/components/form-submit.tsx'
import { FormWrapper } from '#/shared/form/components/form-wrapper.tsx'
import { FormNumberField } from '#/shared/form/fields/form-number-field.tsx'
import { FormPasswordField } from '#/shared/form/fields/form-password-field.tsx'
import { FormSelectField } from '#/shared/form/fields/form-select-field.tsx'
import { FormTextArea } from '#/shared/form/fields/form-text-area.tsx'
import { FormTextField } from '#/shared/form/fields/form-text-field.tsx'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    TextField: FormTextField,
    TextArea: FormTextArea,
    PasswordField: FormPasswordField,
    SelectField: FormSelectField,
    NumberField: FormNumberField,
  },
  formComponents: {
    Submit: FormSubmit,
    Loader: FormLoader,
    Wrapper: FormWrapper,
  },
  fieldContext,
  formContext,
})
