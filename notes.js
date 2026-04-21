let btn=$(".button");
let notesContainer = $(".container")
btn.on("click" , function(){
  
 notesContainer.append(`<div class="note"> <div class="heading"> <div class="btn">
       <i class="fas fa-save save"></i>
          <i class="fa-regular fa-trash-can delete"></i>
        </div> </div>
        <textarea class="note-text" ></textarea></div>`)
        $(".note-text").last().focus();
})
notesContainer.on("click" ,".delete" , function(e){
    e.stopPropagation();
      let delnote =$(this).closest(".note");
    if(confirm ("Are you sure you want to delete")){
        delnote.remove();
    }
        $(".deleted-box").fadeIn('slow').delay(1000).fadeOut();
      
})
notesContainer.on("click" ,".save" , function(e){
      e.stopPropagation();
       $(".note-text").addClass("disabled");
       $(".disabled").attr("readonly" , true)
})