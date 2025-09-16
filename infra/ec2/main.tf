terraform {
  required_version = ">= 1.0.0, < 2.0.0"

  required_providers {
    aws = {
        version = "~> 4.0"
        source = "hashicorp/aws"
    }
  }
}


data "aws_vpc" "default" {
    default = true
}

data "aws_subnets" "default" {
    filter {
        name   = "vpc-id"
        values = [data.aws_vpc.default.id]
    }
}

data "aws_iam_instance_profile" "profile" {
  name = "EC2CloudWatch"
}

resource "aws_security_group" "web_sg" {
  name = "nestjs_sg"
  description = "Allow HTTP and SSH traffic to web server"
  vpc_id = data.aws_vpc.default.id

  tags = {
    Name = "nestjs_sg"
    Author = "psreepathi"
    Environment = "Stage"
  }
}

resource "aws_security_group_rule" "allow_http" {
    type = "ingress"
    from_port = 80
    to_port = 80
    protocol = "tcp"
    security_group_id = aws_security_group.web_sg.id
    description = "Allow HTTP access from anywhere"
    cidr_blocks = ["0.0.0.0/0"]
}

resource "aws_security_group_rule" "allow_ssh" {
    type = "ingress"
    from_port = 22
    to_port = 22
    protocol = "tcp"
    security_group_id = aws_security_group.web_sg.id
    description = "Allow SSH access from my ip address"
    cidr_blocks = ["184.83.72.204/32"]
}

resource "aws_security_group" "datasource_sg" {
  name = "data_source_sg"
  description = "Allow traffic to postgres and rabbitmq to web server"
  vpc_id = data.aws_vpc.default.id

  tags = {
    Name = "nestjs_datasource_sg"
    Author = "psreepathi"
    Environment = "Stage"
  }
}

resource "aws_security_group_rule" "allow_postgres" {
    type = "ingress"
    from_port = 5432
    to_port = 5432
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow Postgres access from web server"
    source_security_group_id = aws_security_group.web_sg.id
}

resource "aws_security_group_rule" "allow_rabbitmq" {
    type = "ingress"
    from_port = 5672
    to_port = 5672
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow RabbitMQ access from web server"
    source_security_group_id = aws_security_group.web_sg.id
}

resource "aws_security_group_rule" "allow_datasource_ssh" {
    type = "ingress"
    from_port = 22
    to_port = 22
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow SSH access from my ip address"
    cidr_blocks = ["184.83.72.204/32"]
}

resource "aws_security_group_rule" "allow_rabbitmq_management" {
    type = "ingress"
    from_port = 15672
    to_port = 15672
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow RabbitMQ management access from my ip address"
    cidr_blocks = ["184.83.72.204/32"]
}

resource "aws_security_group_rule" "allow_smtp_management" {
    type = "ingress"
    from_port = 8025
    to_port = 8025
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow smtp management access from my ip address"
    cidr_blocks = ["184.83.72.204/32"]
}

resource "aws_security_group_rule" "allow_smtp" {
    type = "ingress"
    from_port = 1025
    to_port = 1025
    protocol = "tcp"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow smtp access from web server"
    source_security_group_id = aws_security_group.web_sg.id
}

resource "aws_security_group_rule" "allow_outbound" {
    type = "egress"
    from_port = 0
    to_port = 0
    protocol = "-1"
    security_group_id = aws_security_group.web_sg.id
    description = "Allow all outbound traffic"
    cidr_blocks = ["0.0.0.0/0"]
}

resource "aws_security_group_rule" "allow_datasource_outbound" {
    type = "egress"
    from_port = 0
    to_port = 0
    protocol = "-1"
    security_group_id = aws_security_group.datasource_sg.id
    description = "Allow all outbound traffic"
    cidr_blocks = ["0.0.0.0/0"]
}


resource "aws_instance" "web" {
    ami           = "ami-0cfde0ea8edd312d4"
    instance_type = "t3.micro"
    subnet_id     = element(data.aws_subnets.default.ids, 0)
    associate_public_ip_address = true
    key_name      = "ubuntu"
    iam_instance_profile = data.aws_iam_instance_profile.profile.name
    vpc_security_group_ids = [aws_security_group.web_sg.id]

    tags = {
        Name = "WebServer"
        Author = "psreepathi"
        Environment = "Stage"
    }
}

resource "aws_instance" "datasource" {
    ami           = "ami-0cfde0ea8edd312d4"
    instance_type = "t3.micro"
    subnet_id     = element(data.aws_subnets.default.ids, 0)
    associate_public_ip_address = true
    key_name      = "ubuntu"
    vpc_security_group_ids = [aws_security_group.datasource_sg.id]

    tags = {
        Name = "DataSourceServer"
        Author = "psreepathi"
        Environment = "Stage"
    }
}