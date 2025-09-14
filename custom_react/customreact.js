
const reactelement={
    type:'a',
    props:{
        href:'https://www.google.com',
        target:'_blank',
    },
    children:'click me to visit google'
}

function customRender(reactelement,mainContainer){
    const domElement=document.createElement(reactelement.type);
    domElement.innerHTML=reactelement.children;
    domElement.setAttribute('href',reactelement.props.href);
    domElement.setAttribute('target',reactelement.props.target);

    mainContainer.appendChild(domElement);
}
const mainContainer=document.querySelector('#root');

customRender(reactelement,mainContainer);