let superior = parseInt(document.getElementById('qtd-superior').textContent);
let inferior = parseInt(document.getElementById('qtd-inferior').textContent);
let pista = parseInt(document.getElementById('qtd-pista').textContent);
document.getElementById('tipo-ingresso').value = '';

function comprar(){
    tipoIngresso =  document.getElementById('tipo-ingresso').value;
    quantidade = parseInt(document.getElementById('qtd').value);
 
    
    if (tipoIngresso == 'pista'){
 comprarPista();
    } else if(tipoIngresso == 'inferior'){
     comprarInferior();
    } else if (tipoIngresso == 'superior'){
     comprarSuperior();
    }


}

// descontando valor da quantidade disponivel por tipo de ingresso 
function comprarPista(){
   if(quantidade > pista){
alert (`O ingresso para a Pista foi esgotado!`);

}else{
     pista = pista - quantidade;
     document.getElementById('qtd-pista').textContent = pista;
     alert ('Compra realizada com sucesso!');    
   }

}


function comprarSuperior(){
   if(quantidade > superior){
alert (`O ingresso para a Cadeira Superior foi esgotado!`);

}else{
     superior = superior - quantidade;
     document.getElementById('qtd-superior').textContent = superior;
     alert ('Compra realizada com sucesso!');     
   }

}

function comprarInferior(){
     if (quantidade > inferior){
          alert('O ingresso para a Cadeira Inferior foi esgotado!');
     } else {
          inferior = inferior - quantidade;
          document.getElementById('qtd-inferior').textContent = inferior;
          alert ('Compra realizada com sucesso!');     
     }
}