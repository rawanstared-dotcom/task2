const request=require("request")


const forecast=(latitude,longitude,callback)=>{
const url="http://api.weatherapi.com/v1/current.json?key=7733ae60ad21490081c182958262006&q="+latitude+","+longitude+
"&aqi=no"

request({url,json:true},(error,response)=>{

if(error){
    
    callback("can not reached",undefined)
}
else if(response.body.error){
callback(response.body.error.message,undefined)
}
else{
    callback(undefined,response.body.location.name+" it is "+response.body.current.condition.text)

}
})
}

module.exports=forecast