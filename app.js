

function abrirModal(id){
  document.getElementById(id).style.display = "flex";
}

function fecharModal(id){
  document.getElementById(id).style.display = "none";
}

document.getElementById("cardPapel").onclick= function(){
    abrirModal("modalPapel");
}
document.getElementById("cardPlastico").onclick= function(){
abrirModal("modalPlastico");
}
document.getElementById("cardVidro").onclick= function(){
abrirModal("modalVidro");
}
document.getElementById("cardMetal").onclick= function(){
abrirModal("modalMetal");
}
document.getElementById("modalPapel").onclick= function(){
    fecharModal("modalPapel");
}
document.getElementById("modalPlastico").onclick= function(){
fecharModal("modalPlastico");
}
document.getElementById("modalVidro").onclick= function(){
fecharModal("modalVidro");
}
document.getElementById("modalMetal").onclick= function(){
fecharModal("modalMetal");
}
