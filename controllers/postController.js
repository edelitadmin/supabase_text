const supabase = require('../config/supabase');

exports.createPost = async (req, res) => {
    const { title, content, user_id } = req.body;
    const { data, error } = await supabase
        .from('posts')
        .insert([{ title, content, user_id }])
        .select();
    if (error) return res.status(400).json(error);
    res.status(201).json(data);
}
// exports.getPosts = async (req, res) => {
//     const { data, error } = await supabase
//         .from('posts')
//         .select('*');
//     if (error) return res.status(400).json(error);
//     res.status(200).json(data);
// } 
// exports.getPostById = async (req, res) => {
//     const { id } = req.params;                          
//     const { data, error } = await supabase  
//         .from('posts')
//         .select('*')
//         .eq('id', id)
//         .single();
//     if (error) return res.status(400).json(error);
//     res.status(200).json(data);
// }
