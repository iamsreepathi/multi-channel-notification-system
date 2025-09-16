terraform {
  required_version = ">= 1.0.0, < 2.0.0"

  required_providers {
    aws = {
        source = "hashicorp/aws"
        version = "~> 4.0"
    }
  }

  backend "s3" {
    bucket = "psreepathi-terraform-state"
    key = "notifications-infra/terraform.tfstate"
    encrypt = true
    use_lockfile = true
    region = "us-east-2"
  }
}

provider "aws" {
  region = var.region
}

module "ec2" {
  source = "./ec2"
}
