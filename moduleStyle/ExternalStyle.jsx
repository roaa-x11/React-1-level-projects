
import style from  './style.module.css'

function ExStyle(){

  /*
const Externalstyle ={
backgroundColor: 'darkorchid',
color: 'white',
padding: '20px',
borderRadius: '10px',
textAlign: 'center',
margin: '10px',
width: '200px',
}
*/


return(

//inline style
/*
<div style={Externalstyle}>
this is external style
</div>*/

<div className={style.div}>this is module style</div>

);


}


export default ExStyle;
