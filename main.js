
window.onload = function() {
   
    const tableBody = document.getElementById('users-table-body');
    const searchInput = document.getElementById('search');
    
   
    let usuariosFiltrados = [...usuarios];
    
   
    function renderTable() {
       
        tableBody.innerHTML = '';
        
       
        usuariosFiltrados.forEach((usuario, index) => {
            const row = document.createElement('tr');
            
        
            const nombreCell = document.createElement('td');
            nombreCell.textContent = usuario.nombre;
            row.appendChild(nombreCell);
            
            const apellidosCell = document.createElement('td');
            apellidosCell.textContent = usuario.apellidos;
            row.appendChild(apellidosCell);
            
            const emailCell = document.createElement('td');
            emailCell.textContent = usuario.email;
            row.appendChild(emailCell);
            
            const telefonoCell = document.createElement('td');
            telefonoCell.textContent = usuario.telefono;
            row.appendChild(telefonoCell);
            
           
            const accionesCell = document.createElement('td');
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'X';
            deleteButton.className = 'delete-btn';
           
            deleteButton.onclick = function() {
                eliminarFila(index);
            };
            
            accionesCell.appendChild(deleteButton);
            row.appendChild(accionesCell);
            
           
            tableBody.appendChild(row);
        });
    }
    
    
    function eliminarFila(index) {
       
        usuariosFiltrados.splice(index, 1);
        
      
        renderTable();
    }
    
  
    function filtrarUsuarios(searchTerm) {
        if (searchTerm.length < 3) {
           
            usuariosFiltrados = [...usuarios];
        } else {
            
            usuariosFiltrados = usuarios.filter(usuario => {
                const nombreCompleto = `${usuario.nombre} ${usuario.apellidos}`.toLowerCase();
                return nombreCompleto.includes(searchTerm.toLowerCase());
            });
        }
        
       
        renderTable();
        
      
        if (searchTerm.length >= 3) {
            resaltarCoincidencias(searchTerm);
        }
    }
    
   
    function resaltarCoincidencias(searchTerm) {
        const rows = tableBody.getElementsByTagName('tr');
        
        for (let row of rows) {
            
            const nombreCell = row.cells[0];
            const apellidosCell = row.cells[1];
            
           
            nombreCell.classList.remove('highlight');
            apellidosCell.classList.remove('highlight');
        
            const nombre = nombreCell.textContent.toLowerCase();
            const apellidos = apellidosCell.textContent.toLowerCase();
            const termino = searchTerm.toLowerCase();
            
            if (nombre.includes(termino) || apellidos.includes(termino)) {
              
                if (nombre.includes(termino)) {
                    nombreCell.classList.add('highlight');
                }
                if (apellidos.includes(termino)) {
                    apellidosCell.classList.add('highlight');
                }
            }
        }
    }
    
   
    searchInput.addEventListener('input', function() {
        filtrarUsuarios(this.value);
    });
    
    
    renderTable();
};