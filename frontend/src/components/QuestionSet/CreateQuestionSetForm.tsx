import axios from 'axios';
import { FormProvider, useFieldArray, useForm, useFormContext } from 'react-hook-form';

interface QuestionSetForm{
    title: string;
    questions : {questionText : string; 
        choices:{label: string; text: string ; correctAnswer : boolean}[]; }[];
}

function CreateQuestionSetForm() {
    const defaultValues : QuestionSetForm = {
        title: '',
        questions: [
            {
                choices:[],
                questionText:"",
            },
        ],
    };
    const methods = useForm({defaultValues});
    const { register, watch, handleSubmit } = methods;
    console.log("form values =>", watch());

    const onSubmitHandler = (data: QuestionSetForm) => {
        const accessToken =localStorage.getItem("accessToken");
        axios.post("http://localhost:3000/api/admin/questionset/create", data, {
            headers :{
                Authorization :`Bearer ${accessToken}`,
            },
        })
        .then((response) => {
            alert("question Set created succesfully");

        })
        .catch((error) => {
            alert("failed to create question set")
        });
    };
  return (
    <div>
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmitHandler)}>
                <div>
                    <label>Enter Your Title</label>
                    <input {...register("title")} placeholder={'Enter Your Title'}/>
                </div>
                <CreateQuestions/>
                <button type="submit"> Create QuestionSet</button>
            </form>
        </FormProvider>
    </div>
  );
}

function CreateQuestions(){
    const { register , control} = useFormContext<QuestionSetForm>();

    const { append, remove, fields} = useFieldArray({
        control,
        name:"questions",
    });
    const AddQuestionHandler = () => {
        append({
            choices :[],
            questionText: "",
        });
    };
    return <div>
        <h1> Add your Question</h1>
        {fields?.map((fields, index) => {
            const RemoveQuestionHandler = () => {
                remove(index);
            };
            return <div key={index}>             
            <input {...register(`questions.${index}.questionText`)} placeholder ="Enter your  question"/>
            <button type="button" onClick={RemoveQuestionHandler}>Remove</button>
            <CreateChoices  questionIndex={index}/>
            </div>
        })}
        <button type="button" onClick={AddQuestionHandler}> Add Question</button>
        
    </div>

}

function CreateChoices({questionIndex} : {questionIndex: number}){
    const { register , control} = useFormContext<QuestionSetForm>();

    const { append, remove, fields} = useFieldArray({
        control,
        name:`questions.${questionIndex}.choices`,
    });
    const AddChoicesHandler = () => {
        append({
            label:fields?.length.toString(),
            text: "",
            correctAnswer: false,
        });
    };
    return <div style={ {paddingLeft:"Irem"}}>
        {fields?.map((fields, index) => {
            const RemoveQuestionHandler = () => {
                remove(index);
            };
            return <div key={index}> 
            <input type="checkbox"{...register(`questions.${questionIndex}.choices.${index}.correctAnswer`)}/>

            <input {...register(`questions.${questionIndex}.choices.${index}.text`)} placeholder ="Enter your  choice"/>
            <button type="button" onClick={RemoveQuestionHandler}>Remove</button>
            </div>
        })}
        <button type="button" onClick={AddChoicesHandler}> Add Choices</button>
    </div>;
}
export default CreateQuestionSetForm;
