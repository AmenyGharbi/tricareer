import { FC, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { BtnEnumText } from '../../helpers/model/enum/btn.text.enum';
import { MethodeMsg } from '../../helpers/model/enum/methode.enum';

interface ModalEditProps {
  title?: string;
  message: string;
  open: boolean;
  formConfig?: any;
  initialValues?: any;
  methode: number;
  onSubmit: (data: any) => void;
  onClose: () => void;
}

const ModalEdit = (props: ModalEditProps) => {
  return (
    <Transition appear show={props.open} as={Fragment}>
      <Dialog as="div" open={props.open} onClose={() => {}}>
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center">
          <Dialog.Panel className="bg-white p-6 rounded-lg w-full max-w-5xl">
            <Dialog.Title className="text-lg font-semibold">{props.title}</Dialog.Title>
            <Dialog.Description className="mt-2">{props.message}</Dialog.Description>

            <Formik initialValues={props.initialValues} validationSchema={Yup.object().shape(props.formConfig.validationSchema)} onSubmit={props.onSubmit}>
              <Form className="space-y-5">
                {props.formConfig.fields.map((field: any) => (
                  <div key={field.name}>
                    <label>{field.label}</label>
                    {/* Render different input types based on field.type */}
                    {field.type === 'select' ? (
                      // Render select dropdown
                      <Field as="select" name={field.name} className="form-input   placeholder:text-white-dark">
                        <option value="">Select {field.label}</option>
                        {field.options.map((option: any) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </Field>
                    ) : field.type === 'radio' ? (
                      // Render radio buttons
                      <div>
                        {field.options.map((option: any) => (
                          <div key={option.value}>
                            <Field type="radio" id={option.value} name={field.name} value={option.value} />
                            <label htmlFor={option.value}>{option.label}</label>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Render other input types (e.g., text, number, email)
                      <div className="relative text-white-dark">
                        <Field
                          name={field.name}
                          type={field.inputType}
                          component={field.component}
                          className={`form-input placeholder:text-white-dark  ${field.inputType === 'color' ? 'h-[40px]' : ''}`}
                        />
                      </div>
                    )}
                    <ErrorMessage name={field.name} className="text-danger mt-1" component="div" />
                  </div>
                ))}
                <div className="flex justify-end mt-6">
                  <button type="button" onClick={props.onClose} className="btn btn-outline-danger">
                    {BtnEnumText.BTN_Annuler}
                  </button>
                  <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4">
                    {props.methode === MethodeMsg.METTHODE_EDIT ? BtnEnumText.BTN_MAJ : BtnEnumText.BTN_Enregistrer}
                  </button>
                </div>
              </Form>
            </Formik>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ModalEdit;
