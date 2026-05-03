import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'

const RTE = ({name,control,label,defaultValue=''}) => {
  return (
    <Controller 
      name={name || 'content'}
      control={control}
      render={({field: {onChange}}) =>
       <Editor 
         initialValue={defaultValue}
         apiKey='vcwdjvt4bijnkk703yw9l7tixs4oooctzjxigav7cv6w3rxp'
         onEditorChange={onChange}
           init={{
                            initialValue: defaultValue,
                            height: 430,
                            menubar: true,
                            plugins: [
                                "image",
                                "advlist",
                                "autolink",
                                "lists",
                                "link",
                                "image",
                                "charmap",
                                "preview",
                                "anchor",
                                "searchreplace",
                                "visualblocks",
                                "code",
                                "fullscreen",
                                "insertdatetime",
                                "media",
                                "table",
                                "code",
                                "help",
                                "wordcount",
                                "anchor",
                            ],
                            toolbar:
                                "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
                        }}
       />
      }

    />
  )
}

export default RTE;
