function adicionarItem() {
  const valor = document.getElementById("input-item").value

  if (valor === "") {
  document.getElementById("notificacao-erro").style.display = "flex" 
  return
} 
 
  const novoItem = document.createElement("li")
  novoItem.innerHTML = `
  <input type="checkbox" onclick="marcarItem(this)"/>
  <span class="item-text">${valor}</span>
  <button class="btn-delete" onclick="removerItem(this)">🗑</button>
`
  novoItem.classList.add("list-item")
  document.getElementById("lista").appendChild(novoItem)
  document.getElementById("input-item").value = ""
}

function removerItem(botao) {
  botao.parentElement.remove()
  document.getElementById("notificacao").style.display = "flex"
}

function marcarItem(checkbox) {
  const texto = checkbox.nextElementSibling
  if (checkbox.checked) {
    texto.classList.add("checked")
  } else {
    texto.classList.remove("checked")
  }
}

