function generateCertificate()
{
    studentName = document.getElementById("studentName").value;
    courseName = document.getElementById("courseName").value;
    instituteName = document.getElementById("instituteName").value;
    completionDate = document.getElementById("completionDate").value;

    if(studentName.length<=0 || courseName.length<=0 || instituteName.length<=0 || completionDate<=0)
    {
        document.getElementById("warningField").outerHTML = 
        `<p>Please fill in all fields before generating.</p>`.fontcolor("red");
        ;
    }
    else
    {
        document.getElementById("warningField").outerHTML = 
        `<p>Your certificate preview is ready!</p>`.fontcolor("green");

        document.getElementById("stdName").textContent = studentName;
        document.getElementById("cName").textContent = courseName;
        document.getElementById("instName").outerHTML = `${instituteName}`.fontsize(20);
        document.getElementById("date").textContent = completionDate;

        document.getElementById("charCount").textContent = `Student Name characters: ${studentName.length}`;
        document.getElementById("upperCase").textContent = `Uppercase preview: ${studentName.toUpperCase()}`;

    }


}