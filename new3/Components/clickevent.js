import react,{use state} from 'React';
import "/clickevent()" from clickevent();

function clickevent(){
    const getMessage(){ 
    [message ,setMessage]=usestate("Hello,Click here!")
    }


    const handleclick(){ 
    setMessage("Button clicked");
    }


    return(
        <div ClassName= (classcontainer)>
        <h1>Click here</h1>
    )
    export default clickevent();

}
