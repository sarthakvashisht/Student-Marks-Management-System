
$("#add_user").submit(function(event){
    alert("Student data inserted Successfully");
})


$("#update_user").submit(function(event){
    event.preventDefault();
    var unindexed_array = $(this).serializeArray();
    var data={}
    $.map(unindexed_array,function(n,i){
        data[n['name']]=n['value']

    })
    console.log(data)
    var request={
        "url": `http://localhost:3000/api/student/${data.id}`,
        "method":"PUT",
        "data":data
    }
    $.ajax(request).done(function(response){
        alert("Student data updated successfully !")
    });
});
if(window.location.pathname=='/student'){
    $ondelete=$(".table tbody td a.delete");
    $ondelete.click(function(){
        var id=$(this).attr("data-id")
        var request={
            "url": `http://localhost:3000/api/student/${id}`,
            "method":"DELETE",
            
        }
        if(confirm("Do you really want to delete student record ?")){
            $.ajax(request).done(function(response){
                alert("Data deleted successfully");
                location.reload();
            })
        }

    })
}