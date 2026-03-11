import mongoose, { Document , Model , Schema} from 'mongoose';
mongoose.connect('mongodb+srv://bookstore:sepptember12@cluster0.9wydz.mongodb.net/');

interface IUser extends Document{
    username : string,
    password : string,
}

interface IContent extends Document{
    link : string,
    type : string,
    title : string,
    tags : mongoose.Types.ObjectId[],
    userId : mongoose.Types.ObjectId
}

interface ITag extends Document{
    title : string
}

interface ILink extends Document{
    hash : string,
    userId : mongoose.Types.ObjectId
}

const usersSchema = new Schema<IUser>({
    username : String,
    password : String
})

const contentSchema = new Schema<IContent>({
    link : String,
    type : String,
    title : String,
    tags : [{ type : mongoose.Schema.Types.ObjectId , ref : 'Tag'}],
    userId : { type : mongoose.Schema.Types.ObjectId , ref : 'User'}
    
})

const tagsSchema = new Schema<ITag>({
    title : String
})

const linkShema = new Schema<ILink>({
    hash : String,
    userId : { type : mongoose.Schema.Types.ObjectId , ref : 'User'}
})

const userModel : Model<IUser> = mongoose.model<IUser>('User',usersSchema);
const contentModel : Model<IContent> = mongoose.model<IContent>('Content',contentSchema);
const tagsModel : Model<ITag>= mongoose.model<ITag>('Tag',tagsSchema);
const linkModel : Model<ILink> = mongoose.model<ILink>('Link',linkShema);

export {userModel , contentModel , tagsModel , linkModel};