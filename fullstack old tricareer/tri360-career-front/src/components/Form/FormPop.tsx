import * as Yup from 'yup';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import DynamicForm from './FormDynamic';
import { IconX } from '@tabler/icons-react';

import { useState } from 'react';

// DynamicForm.js
import React from 'react';
import { Formik, Form, Field, ErrorMessage, useField, useFormikContext } from 'formik';

import ImageUploading, { ImageListType } from 'react-images-uploading';
import IconForm from './iconForm';
import { FiBold } from 'react-icons/fi';

interface FormPopProps {
  onSubmit: (data: any) => void;
  onClose: () => void;
  show: boolean;
  title: string;
  message: string;
  initialValues: any;
  formConfig: any;
}

const FormPop = (props: FormPopProps) => {
  const submitForm = (data: any) => {
    props.onSubmit(data);
  };
  console.log('propsshow');
  console.log(props.show);
  const [images, setImages] = useState<any>([]);
  const [imagesFildName, setImagesFildName] = useState<string>('');

  const maxNumber = 69;

  const onChange = (imageList: ImageListType, addUpdateIndex: number[] | undefined) => {
    setImages(imageList as never[]);
  };

  const HandleONSubmit = (data: any) => {
    console.log(data);

    props.onSubmit(data);
  };

  return (
    <Transition appear show={props.show} as={Fragment}>
      <Dialog as="div" open={props.show} onClose={() => {}} className="relative z-[51]">
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-[black]/60" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center px-4 py-8">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="panel border-0  rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark">
                <button type="button" onClick={() => props.onClose()} className="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none">
                  <IconX />
                </button>
                <Dialog.Title className="text-lg font-semibold">{props.title}</Dialog.Title>
                <Dialog.Description className="mt-2">{props.message}</Dialog.Description>
                {/* <div className="text-lg font-medium bg-[#fbfbfb] dark:bg-[#121c2c] ltr:pl-5 rtl:pr-5 py-3 ltr:pr-[50px] rtl:pl-[50px]">{roleToUpdate.roleId ? 'Edit role' : 'Add role'}</div> */}
                <div className="mt-5">
                  <Formik initialValues={props.initialValues} validationSchema={Yup.object().shape(props.formConfig.validationSchema)} onSubmit={HandleONSubmit}>
                    {({ isSubmitting }) => (
                      <Form className="space-y-5">
                        {props.formConfig.fields.map((field: any) => (
                          <div key={field.name}>
                            <label>{field.type !== 'image' ? field.label : ''}</label>
                            {/* Render different input types based on field.type */}
                            {field.type === 'select' ? (
                              // Render select dropdown
                              <Field as="select" name={field.name} className="form-input ps-10 placeholder:text-white-dark">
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
                            ) : field.type === 'image' ? (
                              <div className="custom-file-container" data-upload-id="myFirstImage">
                                <div className="label-container">
                                  <label>qsdqsdqsdds </label>
                                  <button
                                    type="button"
                                    className="custom-file-container__image-clear"
                                    title="Clear Image"
                                    onClick={() => {
                                      setImages([]);
                                    }}
                                  >
                                    ×
                                  </button>
                                </div>
                                <label className="custom-file-container__custom-file"></label>
                                <input type="file" className="custom-file-container__custom-file__custom-file-input" accept="image/*" />
                                <input type="hidden" name="MAX_FILE_SIZE" value="10485760" />
                                <ImageUploading value={images} onChange={onChange} maxNumber={maxNumber}>
                                  {({ imageList, onImageUpload, onImageRemoveAll, onImageUpdate, onImageRemove, isDragging, dragProps }) => (
                                    <div className="upload__image-wrapper">
                                      <button className="custom-file-container__custom-file__custom-file-control" onClick={onImageUpload}>
                                        Choose File...
                                      </button>
                                      &nbsp;
                                      {imageList.map((image, index) => (
                                        <div key={index} className="custom-file-container__image-preview relative">
                                          <img src={image.dataURL} alt="img" className="m-auto" />
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </ImageUploading>
                                {images.length === 0 ? <img src="/assets/images/file-preview.svg" className="max-w-md w-full m-auto" alt="" /> : ''}
                              </div>
                            ) : (
                              // <input name={field.name} className="form-input  placeholder:text-white-dark" type="file" multiple onChange={CustomFileInput} />
                              // Render other input types (e.g., text, number, email)
                              <div className="relative text-white-dark">
                                <Field name={field.name} type={field.inputType} component={field.component} className="form-input  placeholder:text-white-dark" />
                                <IconForm nameIcon={field.name} />
                              </div>
                            )}

                            <ErrorMessage name={field.name} className="text-danger mt-1" component="div" />
                          </div>
                        ))}

                        <button type="submit" disabled={isSubmitting} className="btn  bg-primary text-white  !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_#d50a12]">
                          Submit
                        </button>
                      </Form>
                    )}
                  </Formik>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
export default FormPop;
