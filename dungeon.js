var lbflag17 = false;
var lbflag35 = false;
var lbflag9 = false; /* был в бургере */
var lbflag10 = false;
var lbflag7 = false; /* был в метроже */
var lbflag8 = false; /* был в геях */
var lbflag24 = false; /* дошел до геев */

var lbBanka = false;
var lbExit = false;
var lbShip = false;
var lbBear = false;
var lbMetro = false;
var lbGey = false;
var lbGey1 = false;
var lbSushki = false;
var lbBlin = false;
var lbGren = false;
var lbDino = false;
var lbDinoBlood = false;
var lbСookie = false;
var lbGrenaBoss = false;
var lbGrenaBossGey = false;
var lblast = false;
var lbСookie = false;
var lbSave1 = false;

var ldDelay1 = 200;



function checkSingleFight() {
  if ($("#controls-forward").length > 0) {
   fightForward();
    setTimeout(function(){AngryAjax.goToUrl("/dungeon/inside/", event);},25);
  }
}

function checkMyHealth() {
  if ($('.my-line').find(".percent").length > 0) {   
    if ($('.my-line').find(".percent").css("width").slice(0, -2) * 1 < ldHPmin) {Dungeon.heal();}
  }
}

function HealMe() {
  if ($('.my-line').find(".percent").length > 0) {   
    if ($('.my-line').find(".percent").css("width").slice(0, -2) * 1 < 100) {Dungeon.heal();}
  }
}


function listGroupBossFight(){
 try {
  if (($("div.result").length  != 1) && ($('.radio-attack').filter(':first').length > 0)) {

   setTimeout(function() {
   if ((liNo > 2) && (liNo <= 5) && (lbDinoBlood == true)) {
     $("#useabl--313").trigger('click'); }
   
   if ((liNo > 2) && (liNo <= 5) && (lbDinoBlood == true)) {
     $("#useabl--314").trigger('click'); }  
   else {
     $('.radio-attack').filter(':first').prop('checked', true);} 
   groupFightMakeStep();},3000); 
     
   setTimeout(listGroupBossFight, 7000);}
  else {
   setTimeout(function(){AngryAjax.goToUrl("/dungeon/inside/", event);},1000);
   timer1 = setInterval('mainMoveLoop()', 500); 
  }
 } 
  catch (e) {}
} 

function listGroupObamaFight(){
 try {
  var liNo = Number($(".current").html());
   

  if (($("div.result").length  != 1) && ($('.radio-attack').filter(':first').length > 0)) {
 
   if ((liNo > 0) && (liNo <= 6) && (lbGrenaBoss == true)) {
     jQuery('img[src*="obj/8march3/fight_item/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march3/fight_item/5.png"]').parent().find("input[type=radio]").first().trigger('click')
     jQuery('img[src*="obj/halloween/2017/9.png"]').parent().find("input[type=radio]").first().trigger('click'); 
     jQuery('img[src*="obj/halloween/2017/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march5/fight_item/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march5/fight_item/5.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/weapon46.png"]').parent().find("input[type=radio]").first().trigger('click');     

groupFightMakeStep();
  }
  else if ((liNo < 5) && (lbDinoBlood == true)) {
     $("#useabl--313").trigger('click'); groupFightMakeStep();

  if ((liNo > 2) && (liNo <= 5) && (lbDinoBlood == true)) {
     $("#useabl--314").trigger('click'); }
  }
  else {
 
  if ((liNo == 9) && (lbShip == true)) {
    setTimeout(function() {$("#useabl-171").trigger('click'); groupFightMakeStep();},3000);  
   }
   else {
    if ((liNo == 6) && (lbBear == true)) {
       setTimeout(function() {$("#useabl-3").trigger('click'); groupFightMakeStep();},3000);  
    } 
    else 
      {setTimeout(function() {$('.radio-attack').filter(':first').prop('checked', true); groupFightMakeStep();},3000); }
   }  
 } 


   setTimeout(listGroupObamaFight, 7000);
  
  }
  else {
   setTimeout(function(){AngryAjax.goToUrl("/dungeon/inside/", event);},1000);
   timer1 = setInterval('mainMoveLoop()', 500); 
  }
 } 
  catch (e) {}
} 

function listGroupGeyFight()
	{
		try 
		{
		var liNo = Number($(".current").html());   
		if (($("div.result").length  != 1) && ($('.radio-attack').filter(':first').length > 0)) 		
				{
					if ((liNo > 0) && (liNo <= 1) && (lbGrenaBossGey == true)) 
					{
					jQuery('img[src*="obj/fight_item/weapon89.png"]').parent().find("input[type=radio]").first().trigger('click');     
					groupFightMakeStep();
					}	
						    					
					else {
 
  					if ((liNo > 5) && (liNo < 8) && (lblast == true)) {
    					$('.list-users').find('.dead').remove(); // спрятать мертвых
					setTimeout(function() {$('.radio-attack').filter(':last').prop('checked', true); groupFightMakeStep();},1000);
   					}					
					  
  					if ((liNo > 10) && (liNo < 13) && (lblast == true)) {
    					$('.list-users').find('.dead').remove(); // спрятать мертвых
					setTimeout(function() {$('.radio-attack').filter(':last').prop('checked', true); groupFightMakeStep();},1000);
   					}

					if ((liNo > 15) && (liNo < 18) && (lblast == true)) {
    					$('.list-users').find('.dead').remove(); // спрятать мертвых
					setTimeout(function() {$('.radio-attack').filter(':last').prop('checked', true); groupFightMakeStep();},1000);
   					}

					if ((liNo > 20) && (liNo < 23) && (lblast == true)) {
    					$('.list-users').find('.dead').remove(); // спрятать мертвых
					setTimeout(function() {$('.radio-attack').filter(':last').prop('checked', true); groupFightMakeStep();},1000);
   					}

					else 
					{
					setTimeout(function() {$('.radio-attack').filter(':first').prop('checked', true); groupFightMakeStep();},500); 
					}
				}
					setTimeout(listGroupGeyFight, 7000);
				}
			else 
			{
			setTimeout(function(){AngryAjax.goToUrl("/dungeon/inside/", event);},1000);
			timer1 = setInterval('mainMoveLoop()', 500); 
			}
		} 
		catch (e) {}
	} 

function listGroupFight(){
	try {
	var liNo = Number($(".current").html());

  	if (($("div.result").length  != 1) && ($('.radio-attack').filter(':first').length > 0)) {
   	if ((lbDino == true) && (liNo == 1)) 
     	{$("#useabl--310").trigger('click');}
   	else    
   	{ if ((liNo > 0) && (liNo <= 3) && (lbGren == true) || (liNo > 0) && (liNo <= 3) && (lbSushki == true)) {
     jQuery('img[src*="obj/8march3/fight_item/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march3/fight_item/5.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/halloween/2017/9.png"]').parent().find("input[type=radio]").first().trigger('click'); 
     jQuery('img[src*="obj/halloween/2017/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march5/fight_item/4.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/8march5/fight_item/5.png"]').parent().find("input[type=radio]").first().trigger('click');
     jQuery('img[src*="obj/weapon46.png"]').parent().find("input[type=radio]").first().trigger('click');     

    }
   } 

   setTimeout(function() {groupFightMakeStep();},500); 
   setTimeout(listGroupFight, 7000);}
  else {
   setTimeout(function(){AngryAjax.goToUrl("/dungeon/inside/", event);},500);
   timer1 = setInterval('mainMoveLoop()', 500); 
  }
 } 
  catch (e) {}
} 



	function mainMoveLoop() {
	switch(DungeonViewer.roomCurrent)
	{
	
	case "room-41":
	checkSingleFight();
	DungeonViewer.tryToGoToRoom('room-1');
	break /* room-41 */
	
	case "room-1":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-4").length > 0) DungeonViewer.tryToGoToRoom('room-4');},100);
	break /* room-1 */
	
	case "room-4":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-2").length > 0) DungeonViewer.tryToGoToRoom('room-2');},100);
	clearInterval(timer1);
	setTimeout(function(){listGroupFight();},300);
	break /* room-4 */
	
	case "room-2":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-3").length > 0) DungeonViewer.tryToGoToRoom('room-3');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-13").length > 0) DungeonViewer.tryToGoToRoom('room-13');},100);
	}
	break /* room-2 */
	
	case "room-3":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-5").length > 0) DungeonViewer.tryToGoToRoom('room-5');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-2").length > 0) DungeonViewer.tryToGoToRoom('room-2');},100);
	}
	break /* room-3 */ 
	
	case "room-5":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-11").length > 0) DungeonViewer.tryToGoToRoom('room-11');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-3").length > 0) DungeonViewer.tryToGoToRoom('room-3');},100);
	}
	break /* room-5 */
	
	case "room-11":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-6").length > 0) DungeonViewer.tryToGoToRoom('room-6');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-5").length > 0) DungeonViewer.tryToGoToRoom('room-5');},100);
	}
	break /* room-11 */	
	
	case "room-6":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-46").length > 0) DungeonViewer.tryToGoToRoom('room-46');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-11").length > 0) DungeonViewer.tryToGoToRoom('room-11');},100);
	}
	break /* room-6 */
	
	case "room-46":
	checkSingleFight();
	if ((lbMetro == true) && (lbflag7 == false)) {
	setTimeout(function(){if ($(".goto-room-7").length > 0) DungeonViewer.tryToGoToRoom('room-7');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-6").length > 0) DungeonViewer.tryToGoToRoom('room-6');},100);
	}
	break /* room-46 */
	
	case "room-7":
	checkSingleFight();
	setTimeout(function(){if ($('.my-line').length > 0) {checkMyHealth();}},800);
	if (lbflag7 == false) {
	lbflag7 = true;
	setTimeout(function(){Dungeon.useObject(7, 3);},3000);
	clearInterval(timer1);
	setTimeout(function(){listGroupObamaFight();},10000);
	}
	else {
	setTimeout(function(){Dungeon.useObject(7, 4);},2000);
	if (lbSushki == true) {setTimeout(function(){Dungeon.useObject(7, 0);},4000);}
	setTimeout(function(){if ($(".goto-room-46").length > 0) DungeonViewer.tryToGoToRoom('room-46');},7000);
	}
	break /* МЕТРОЖА */

	case "room-13":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-14").length > 0) DungeonViewer.tryToGoToRoom('room-14');},100);
	break /* room-13 */

	case "room-14":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-15").length > 0) DungeonViewer.tryToGoToRoom('room-15');},100);
	break /* room-14 */
	
	case "room-15":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-16").length > 0) DungeonViewer.tryToGoToRoom('room-16');},100);
	clearInterval(timer1);
	setTimeout(function(){listGroupFight();},200);
	break /* room-15 */
	
	case "room-16":
	checkSingleFight();
	setTimeout(function(){if ($(".goto-room-25").length > 0) DungeonViewer.tryToGoToRoom('room-25');},100);
	break /* room-16 */
	
	case "room-25":
	checkSingleFight();
	if ((lbSave1 == true) && (lbflag17 == false) || (lbGey == true) && (lbflag24 == false)) {
	setTimeout(function(){if ($(".goto-room-17").length > 0) DungeonViewer.tryToGoToRoom('room-17');},100);
	}
	else {
	setTimeout(function(){if ($(".goto-room-26").length > 0) DungeonViewer.tryToGoToRoom('room-26');},100);
	}	
	break /* room-25 */
	
	case "room-17":
	checkSingleFight();
	if (lbSave1 == true) 
	{

if (lbflag17 == false)
{
	lbflag17=true;
	setTimeout(function(){Dungeon.useObject(17, 0);},200);}	
}

	if ((lbGey == true) && (lbflag24 == false)) {
	setTimeout(function(){if ($(".goto-room-18").length > 0) DungeonViewer.tryToGoToRoom('room-18');},300);
	}
	else {
	setTimeout(function(){if ($(".goto-room-25").length > 0) DungeonViewer.tryToGoToRoom('room-25');},300);
	}
	break /* room-17 */
	
	case "room-18":
	checkSingleFight();
	if ((lbGey == true) && (lbflag24 == false)) {
            setTimeout(function(){if ($(".goto-room-19").length > 0) DungeonViewer.tryToGoToRoom('room-19');},100);
         }
         else { 
           setTimeout(function(){if ($(".goto-room-17").length > 0) DungeonViewer.tryToGoToRoom('room-17');},100);
         } 
       break /* room-18 */ 

	case "room-19":
         checkSingleFight();         
         if ((lbGey == true) && (lbflag24 == false)) {
            setTimeout(function(){if ($(".goto-room-20").length > 0) DungeonViewer.tryToGoToRoom('room-20');},100);
         }
         else { 
           setTimeout(function(){if ($(".goto-room-18").length > 0) DungeonViewer.tryToGoToRoom('room-18');},100);
         } 
       break /* room-19 */ 
      
       case "room-20":
         checkSingleFight();                  
         if ((lbGey == true) && (lbflag24 == false)) {            
             setTimeout(function(){if ($(".goto-room-22").length > 0) DungeonViewer.tryToGoToRoom('room-22');},100);            
         }
         else { 
           setTimeout(function(){if ($(".goto-room-19").length > 0) DungeonViewer.tryToGoToRoom('room-19');},100);
         } 
	clearInterval(timer1);
         setTimeout(function(){listGroupFight();},300);
       break /* room-20 */ 
	
	case "room-22":
         checkSingleFight();                   
         if ((lbGey == true) && (lbflag24 == false)) {
            setTimeout(function(){if ($(".goto-room-23").length > 0) DungeonViewer.tryToGoToRoom('room-23');},100);
         }
         else { 
           setTimeout(function(){if ($(".goto-room-20").length > 0) DungeonViewer.tryToGoToRoom('room-20');},100);
         } 
       break /* room-22 */

	case "room-23":
         checkSingleFight();                   
         if ((lbGey == true) && (lbflag24 == false)) {            
             setTimeout(function(){if ($(".goto-room-24").length > 0) DungeonViewer.tryToGoToRoom('room-24');},100);            
         }
         else { 
           setTimeout(function(){if ($(".goto-room-22").length > 0) DungeonViewer.tryToGoToRoom('room-22');},100);
         } 
       break /* room-23 */

	case "room-24":
         checkSingleFight();                   
         if ((lbGey1 == true) && (lbflag24 == false)) {  
             setTimeout(function(){if ($(".goto-room-8").length > 0) DungeonViewer.tryToGoToRoom('room-8');},100);            
         }
         else { 
	lbflag24 = true;
           setTimeout(function(){if ($(".goto-room-23").length > 0) DungeonViewer.tryToGoToRoom('room-23');},100);
         } 
       break /* room-24 */ 

      case "room-8":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {checkMyHealth();}},800);
         if (lbflag24 == false) {
           lbflag24 = true;
           setTimeout(function(){Dungeon.useObject(8, 3);},3000);
           clearInterval(timer1);
           setTimeout(function(){listGroupGeyFight();},10000);      
         }
         else {
            setTimeout(function(){Dungeon.useObject(7, 4);},2000);    
	if (lbBlin == true) {setTimeout(function(){Dungeon.useObject(8, 1);},4000);}  
	if (lbСookie == true) {setTimeout(function(){Dungeon.useObject(8, 0);},4000);}       
          setTimeout(function(){if ($(".goto-room-24").length > 0) DungeonViewer.tryToGoToRoom('room-24');},7000); 
         }                  
      break /* геях */


       case "room-26":
         checkSingleFight();          
         setTimeout(function(){if ($(".goto-room-27").length > 0) DungeonViewer.tryToGoToRoom('room-27');},100);
      break /* room-26 */ 

      case "room-27":
         checkSingleFight(); 
         setTimeout(function(){if ($(".goto-room-28").length > 0) DungeonViewer.tryToGoToRoom('room-28');},100);
         clearInterval(timer1);
         setTimeout(function(){listGroupFight();},300);    
    
       break /* room-27 */ 


       case "room-28":
         checkSingleFight(); 
         setTimeout(function(){if ($(".goto-room-42").length > 0) DungeonViewer.tryToGoToRoom('room-42');},100);
      break /* room-28 */


      case "room-42":
         checkSingleFight();          
         setTimeout(function(){if ($(".goto-room-43").length > 0) DungeonViewer.tryToGoToRoom('room-43');},100);
      break /* room-42 */

      case "room-43":
         checkSingleFight();                          
            if ((lbflag35 == false) || (lbflag9 == true))            
              setTimeout(function(){if ($(".goto-room-30").length > 0) DungeonViewer.tryToGoToRoom('room-30');},100);            
            else {
              setTimeout(function(){if ($(".goto-room-31").length > 0) DungeonViewer.tryToGoToRoom('room-31');},100);
            }            
      break /* room-43 */      

      case "room-30":
         checkSingleFight();         
         if ((lbflag35 == false) || (lbflag9 == true)) {
           setTimeout(function(){if ($(".goto-room-35").length > 0) DungeonViewer.tryToGoToRoom('room-35');},100);
         }
         else {
           setTimeout(function(){if ($(".goto-room-43").length > 0) DungeonViewer.tryToGoToRoom('room-43');},100);
         } 
      break /* room-30 */

      case "room-35":
         checkSingleFight();         
         if (lbflag35 == false) {	
           setTimeout(function(){Dungeon.useObject(35, 0);},200);}
         lbflag35 = true; 
         if (lbflag9 == false) {
           setTimeout(function(){if ($(".goto-room-30").length > 0) DungeonViewer.tryToGoToRoom('room-30');},300);
          }
         else {
           setTimeout(function(){if ($(".goto-room-36").length > 0) DungeonViewer.tryToGoToRoom('room-36');},300);
          } 
                   
      break /* room-35 */
   
      case "room-31":
         checkSingleFight();               
         if (lbflag9 == false) {
           setTimeout(function(){if ($(".goto-room-32").length > 0) DungeonViewer.tryToGoToRoom('room-32');},100);
           clearInterval(timer1);
           setTimeout(function(){listGroupFight();},500);    
         }
         else {
           setTimeout(function(){if ($(".goto-room-43").length > 0) DungeonViewer.tryToGoToRoom('room-43');},100);
         } 
      break /* room-31 */

      case "room-32":
         checkSingleFight();              
         if (lbflag9 == false) {
           setTimeout(function(){if ($(".goto-room-33").length > 0) DungeonViewer.tryToGoToRoom('room-33');},100);
         }
         else {
           setTimeout(function(){if ($(".goto-room-31").length > 0) DungeonViewer.tryToGoToRoom('room-31');},100);
         } 
      break /* room-32 */


      case "room-33":
         checkSingleFight();                  
         if (lbflag9 == false) {
           setTimeout(function(){if ($(".goto-room-34").length > 0) DungeonViewer.tryToGoToRoom('room-34');},100);
         }
         else {
           setTimeout(function(){if ($(".goto-room-32").length > 0) DungeonViewer.tryToGoToRoom('room-32');},100);
         } 
      break /* room-33 */

      case "room-34":
         checkSingleFight();                  
         if (lbflag9 == false) {
           setTimeout(function(){if ($(".goto-room-9").length > 0) DungeonViewer.tryToGoToRoom('room-9');},100);
         }
         else {
           setTimeout(function(){if ($(".goto-room-33").length > 0) DungeonViewer.tryToGoToRoom('room-33');},100);
         } 
      break /* room-34 */
  
      case "room-9":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {checkMyHealth();}},800);
         if (lbflag9 == false) {
           lbflag9 = true;
           setTimeout(function(){Dungeon.useObject(9, 4);},3000);
           clearInterval(timer1);
           setTimeout(function(){listGroupObamaFight();},10000);      
         }
         else {
            setTimeout(function(){Dungeon.useObject(9, 3);},2000);
            if (lbBanka == true) {setTimeout(function(){Dungeon.useObject(9, 0);},4000);}
          setTimeout(function(){if ($(".goto-room-34").length > 0) DungeonViewer.tryToGoToRoom('room-34');},7000); 
         }
                  
      break /* БУРГЕР */ 



      case "room-36":
         checkSingleFight();
	setTimeout(function(){if ($('.my-line').length > 0) {HealMe();}},100);
	setTimeout(function(){if ($(".goto-room-44").length > 0) DungeonViewer.tryToGoToRoom('room-44');},100);
      break /* room-36 */


      case "room-44":
         checkSingleFight();             
           setTimeout(function(){if ($(".goto-room-37").length > 0) DungeonViewer.tryToGoToRoom('room-37');},100);
           clearInterval(timer1);
           setTimeout(function(){listGroupFight();},300);    
         
      break /* room-44 */      

      case "room-37":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {HealMe();}},100);
         setTimeout(function(){if ($(".goto-room-38").length > 0) DungeonViewer.tryToGoToRoom('room-38');},100);
      break /* room-37 */

       case "room-38":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {HealMe();}},100);
         setTimeout(function(){if ($(".goto-room-39").length > 0) DungeonViewer.tryToGoToRoom('room-39');},100);
      break /* room-38 */

      case "room-39":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {HealMe();}},100);
         setTimeout(function(){if ($(".goto-room-40").length > 0) DungeonViewer.tryToGoToRoom('room-40');},100);
      break /* room-39 */

       case "room-40":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {HealMe();}},100);
         setTimeout(function(){if ($(".goto-room-10").length > 0) DungeonViewer.tryToGoToRoom('room-10');},100);
      break /* room-40 */


      case "room-10":
         checkSingleFight(); 
         setTimeout(function(){if ($('.my-line').length > 0) {Dungeon.heal();}},800);
         
         if (lbflag10 == false) {
           lbflag10 = true;
           setTimeout(function(){Dungeon.useObject(10, 2);},3000);
           clearInterval(timer1);
           setTimeout(function(){listGroupObamaFight();},10000);      
         }
         else {
           setTimeout(function(){Dungeon.useObject(10, 1);},2000);
           clearInterval(timer1);
           if (lbExit == true) {setTimeout(function(){Groups.leave('dungeon');},6000);}
         }
                
      break /* АМЕРИКА */ 
   }
}

var lcPerson = $('#personal').html();
lcPerson = lcPerson.slice(lcPerson.indexOf('<b>') + 3,lcPerson.indexOf(']</b>') + 1);

if (lcPerson == 'zaverk [24]' || lcPerson == 'Бэрримор [24]' || 'Сайлас Гривз[24]' || 'painted[24]') {
lbDino = true; /* Прогонять Агентов Рыком динозавра (3ий ход в стенке) */

lbDinoBlood = false; /* Прогонять Агентов Рыком динозавра (3ий ход в стенке) */
lbGrenaBoss = false; /* Кидать гранаты на всех боссах (кроме геев) */

lbMetro = true;
lbSushki = false;
lbGren = false;

lbSave1 = true;

lbGey = true;
lbGey1 = true;
lbGrenaBossGey = true;
lbBlin = false;
lbСookie = false;
lblast = false;

lbBanka = false;
lbExit = true;
var ldHPmin = 35;

ldDelay1 = 400;

}
else
{
 alert('Кукусики моя любимка ' + lcPerson + '! \n Я тут, что бы облегчить твою прекрасную жизнь и пройти за тебя подземку.' 
                     +  ' Что испльзовать? ');

lbDino = confirm("Прогонять Агентов Рыком динозавра (3ий ход в стенке)?");
lbDinoBlood = confirm("Использовать кровопускание-2 на боссах (3-4ый ход в стенке)?");

lbGrenaBoss = confirm("Кидать гранаты на всех боссах (кроме геев)?");

lbMetro = confirm("Ходить на Метрожу?");
if (lbMetro == true) {lbSushki = confirm("Брать Сушки?");}
if (lbSushki == false) {lbGren = confirm("Пулять гранаты в боях с Агентами?");}

lbSave1 = confirm("Сохраняться на 1 выходе?");

lbGey = confirm("Ходить к Геям?");
if (lbGey == true) {lbGey1 = confirm("Нападать на Геев?");}
if (lbGey1 == true)  {lbGrenaBossGey = confirm("Кинуть кибергрену?");}
if (lbGey1 == true)  {lbBlin = confirm("Брать Блины?");}
if ((lbGey1 == true) && (lbBlin == false)) {lbСookie = confirm("Брать Печеньку?");}

lblast = confirm("Когда нельзя бить Геев, бьет агентов");

lbBanka = confirm("Брать ли Банку Огурцов после победы над Бургером?");

lbExit = confirm("Выходить?");

var ldHPmin = 35;
ldHPmin = prompt("% здоровья при котором лечиться аптечкой (кроме последних комнат перед Обамой, там будет лечиться каждый раз, не глядя на процент):", '35');

}


/* lbShip = confirm("Всплывать на подлодке (на Обаме; 9-ый ход)?"); */
/* lbBear = confirm("Вызвать мишку (на Обаме; 6-ой ход)?");*/





/*
if (lcPerson == 'Lucas [24]') {
	lbDino = true;
	ldDelay1 = prompt("Время на один ход (в миллисекундах):", '500'); 
}
*/


var timer1 = setInterval('mainMoveLoop()', ldDelay1);
