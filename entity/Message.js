
class Message {
     constructor(content, sender,time) {
         this.content = content;
         this.sender = sender;
         this.time = new Date();
     }
}
//等效
/*module.exports = {
    createMessage : (content, sender) => new Message(content, sender)
}*/
module.exports.createMsg = (content, sender) => new Message(content, sender);