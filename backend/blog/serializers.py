"""Blog serializers"""
from rest_framework import serializers
from .models import Post, Comment, Tag

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name']

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'author', 'content', 'created_at']

class PostSerializer(serializers.ModelSerializer):
    comments = CommentSerializer(many=True, read_only=True)
    author_name = serializers.CharField(source='author.username', read_only=True)
    comment_count = serializers.SerializerMethodField()
    tags = serializers.ListField(child=serializers.CharField(), write_only=True, required=False)
    tag_list = TagSerializer(source='tags', many=True, read_only=True)
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'summary', 'author', 'author_name', 
                  'created_at', 'updated_at', 'is_published', 'views', 'image',
                  'comments', 'comment_count', 'tags', 'tag_list']
    
    def get_comment_count(self, obj):
        return obj.comments.count()
    
    def create(self, validated_data):
        tags_data = validated_data.pop('tags', [])
        
        # 自动生成摘要
        if not validated_data.get('summary') and validated_data.get('content'):
            content = validated_data['content']
            validated_data['summary'] = content[:200] + '...' if len(content) > 200 else content
        
        post = Post.objects.create(**validated_data)
        
        # 处理标签
        for tag_name in tags_data:
            tag_name = tag_name.strip().lower()
            if tag_name:
                tag, _ = Tag.objects.get_or_create(name=tag_name)
                post.tags.add(tag)
        
        return post
    
    def update(self, instance, validated_data):
        tags_data = validated_data.pop('tags', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # 更新标签
        if tags_data is not None:
            instance.tags.clear()
            for tag_name in tags_data:
                tag_name = tag_name.strip().lower()
                if tag_name:
                    tag, _ = Tag.objects.get_or_create(name=tag_name)
                    instance.tags.add(tag)
        
        return instance
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        # 将 tag_list 转换为 tags 返回给前端
        data['tags'] = [tag['name'] for tag in data.pop('tag_list', [])]
        return data
