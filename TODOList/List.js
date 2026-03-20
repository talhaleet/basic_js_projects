

document.addEventListener('DOMContentLoaded', (event) => {
    const btn = document.querySelector(".btn");
    const inputValue = document.querySelector(".input");

    btn.addEventListener('click', function () {
        if (inputValue.value.trim() !== "") {
            const mytemplete = document.querySelector(".mytemplete");
            const templateContent = mytemplete.content.cloneNode(true);
            const newElement = templateContent.querySelector('.list-content');
            newElement.textContent = inputValue.value;
        
            const crossIcon = templateContent.querySelector('.crossicon');
            crossIcon.addEventListener('click', function () {
                crossIcon.parentElement.remove();
            });

            document.getElementById('targetContainer').appendChild(templateContent);
            inputValue.value = ""; 
        } else {
            alert("Enter input first");
        }
    });
});







 




    




